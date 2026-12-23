#!/usr/bin/env python3
"""Importe de VRAIS sujets (aucun énoncé rédigé par IA) vers annales/.

Usage : python3 tools/import_annales.py <dossier-des-sources> [partie ...]
Parties : maths (approfondissement compris) physique svt techno francais hgemc langues

Sources attendues dans le dossier (voir annales/CREDITS.md) :
  src/coop, src/coop_crpe, src/coop_ffjm, src/pc, src/svt2   dépôts de la Forge des communs numériques
  fm/brevet-<matière>-<centre>-<année>-{sujet,correction}.pdf   sujets officiels du DNB

Les énoncés sont repris mot pour mot : images des pages, ou texte extrait du PDF (mots soulignés compris).
Les textes et photos de tiers encore protégés ne sont pas recopiés : on renvoie vers le PDF du sujet.
Dépendances : pip install pymupdf pillow
"""
import datetime, glob, html, json, os, re, sys, unicodedata
from concurrent.futures import ProcessPoolExecutor

ICI = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SORTIE = os.path.join(ICI, 'annales')
LARGEUR = 1200
FM = 'https://www.freemaths.fr/sujets-dnb-college/brevet-serie-generale/'

# ---------------------------------------------------------------- images
def _image(tache):
    """(source, page|None, cadre|None, destination) -> (destination, largeur, hauteur)"""
    from PIL import Image, ImageChops
    src, page, bas, dest = tache
    deja = os.path.join(SORTIE, dest)
    if os.path.exists(deja) and not os.environ.get('REFAIRE'):   # REFAIRE=1 pour tout recalculer
        return (dest,) + Image.open(deja).size
    if page is None:
        im = Image.open(src)
        if im.mode in ('RGBA', 'LA', 'P'):
            im = im.convert('RGBA'); fond = Image.new('RGBA', im.size, 'white'); im = Image.alpha_composite(fond, im)
        im = im.convert('RGB')
    else:
        import pymupdf
        p = pymupdf.open(src)[page]
        r = p.rect
        # On retire l'en-tête et le pied de page (code du sujet, numéro) sans jamais couper le texte voisin.
        haut, pied = r.height * .012, r.height * .99
        for b in p.get_text('dict')['blocks']:
            for l in b.get('lines', []):
                t = ' '.join(x['text'] for x in l['spans']).strip(); y0, y1 = l['bbox'][1], l['bbox'][3]
                if not re.search(r'(?i)page\s*:?\s*\d|^\d+\s*(/|sur)\s*\d+$|^\d\d ?(gen|lv|pro)\w+|^rep[èe]re|^dnb\b|^session|^[ée]preuve\s*:|dipl[ôo]me national|s[ée]rie g[ée]n[ée]rale$', t) and not (re.match(r'-? ?\d{1,2} ?-?$', t) and (y0 > r.height * .94 or y1 < r.height * .04)): continue
                if y0 > r.height * .88: pied = min(pied, y0 - 3)
                elif y1 < r.height * .09: haut = max(haut, y1 + 1)
        clip = pymupdf.Rect(0, haut, r.width, bas if bas else pied)
        px = p.get_pixmap(dpi=190, clip=clip); im = Image.frombytes('RGB', (px.width, px.height), px.samples)
    boite = ImageChops.difference(im, Image.new('RGB', im.size, 'white')).convert('L').point(lambda v: 255 if v > 24 else 0).getbbox()
    if not boite: return None
    m = 14
    im = im.crop((max(0, boite[0] - m), max(0, boite[1] - m), min(im.width, boite[2] + m), min(im.height, boite[3] + m)))
    if im.width > LARGEUR: im = im.resize((LARGEUR, round(im.height * LARGEUR / im.width)), Image.LANCZOS)
    # Noir et blanc quand il n'y a pas de couleur : fichiers plus légers.
    ecart = ImageChops.difference(im, im.convert('L').convert('RGB')).convert('L').point(lambda v: 255 if v > 26 else 0)
    if ecart.histogram()[255] < 40: im = im.convert('L')
    os.makedirs(os.path.dirname(os.path.join(SORTIE, dest)), exist_ok=True)
    if '2024-amerique-du-nord-annexe' in dest: im = im.crop((0, 0, im.width, int(im.height * .9))).rotate(90, expand=True)   # carte imprimée en travers
    im.save(os.path.join(SORTIE, dest), 'WEBP', quality=42, method=6)
    return dest, im.width, im.height

class Images:
    def __init__(self): self.taches = {}
    def ajoute(self, src, dest, page=None, bas=None):
        self.taches[dest] = (src, page, bas, dest); return '@@%s@@' % dest
    def produit(self):
        self.dim = {}
        with ProcessPoolExecutor() as ex:
            for r in ex.map(_image, self.taches.values(), chunksize=4):
                if r: self.dim[r[0]] = r[1:]
    def remplace(self, texte, alt):
        def f(m):
            d = self.dim.get(m.group(1))
            return '![%s](annales/%s "%dx%d")' % (alt.replace(']', ')'), m.group(1), d[0], d[1]) if d else ''
        return re.sub(r'@@(.+?)@@', f, texte) if texte else texte

IMG = Images()
FICHES = []

def recolle(md):
    """recolle les lignes et les mots coupés par la mise en page du PDF"""
    out = []
    for b in re.split(r'\n{2,}', md.strip()):
        b = b.strip()
        if not out and re.fullmatch(r'[a-zé]+\.', b): continue          # fin de phrase orpheline (« copie. »)
        spec = r'(>|!\[|\||- |\*\*(\d|[a-z]\)))'
        if out and re.match(r'[a-zàâéèêîôûç(]', b) and not re.match(spec, b) and not re.match(r'(>|!\[|\|)', out[-1]):
            if out[-1].endswith('**') and out[-1].startswith('**') and '\n' not in out[-1]: out[-1] = out[-1][:-2] + ' ' + b + '**'; continue
            if not re.search(r'[.!?:;…]\W*$', out[-1]): out[-1] += ' ' + b; continue
        out.append(b)
    return re.sub(r'(?<=[a-zé])- (?=[a-zé])', '', '\n\n'.join(out))

# intitulés coupés en deux lignes dans les PDF
SUITES = [('Vichy, collaboration,', 'Vichy, collaboration, Résistance.'), ('Civils et', 'Civils et militaires dans la Première Guerre mondiale'), ('années 1980 en', 'années 1980 en France'),
    ('l’alternance et la', 'l’alternance et la cohabitation'), ('construction de nouveaux', 'construction de nouveaux États'), ('ruraux, montagnes,', 'ruraux, montagnes, secteurs touristiques peu urbanisés) et leurs atouts'),
    ('l’Europe dans le', 'l’Europe dans le monde'), ('une problématique', 'une problématique spécifique'), ('Aménager pour', 'Aménager pour répondre aux inégalités croissantes entre territoires français'),
    ('géographie d\'une France', 'géographie d’une France mondialisée'), ('géographie d’une France', 'géographie d’une France mondialisée'), ('entre territoires', 'entre territoires français, à toutes les échelles'), ('l’entre-', 'l’entre-deux-guerres'), ('l\'entre-', 'l’entre-deux-guerres')]
REBUT = r'(?i)^[\W_]*((et utiliser |mobiliser |maîtriser )?(des |les )?rep[èe]res (historiques|g[ée]ographiques)[\W_]*(\(?\d+ points\)?)?|points\)|r[ée]sistance\.?|[ée]tats\.?|mondialis[ée]e|secteurs touristiques.*atouts|fran[çc]ais à toutes les [ée]chelles\.?|monde|\(?\d+ points\)?|avec la copie)[\W_]*$'

def intitule(st):
    st = re.sub(r'\s+points\)$', '', re.sub('__', '', st).strip())
    for a, b in SUITES:
        if st.endswith(a): return st[:-len(a)] + b
    return '' if re.fullmatch(r'(?i)\W*(\d+|\d+ points|histoire|g[ée]ographie)\W*', st) else st.rstrip('.')

def range_hg(k):
    b = k['e'].split('\n\n'); st = intitule(k.get('st') or '')
    tete = {'histoire': 'HISTOIRE', 'geographie': 'GÉOGRAPHIE', 'emc': 'EMC'}[k['s']]
    b = [re.sub(r'^(__g[ée]ographiques__ copie\.|\(?\d* ?points\)|__repères[^_]*__ monde)\s*', '', x) for x in b]
    i = next((i for i, x in enumerate(b) if re.match(r'\*\*\W*(histoire|g[ée]ographie)', x, re.I)), None)
    if i is not None: b[i] = '**' + tete + (' – ' + st if st else '') + '**'
    k['e'] = '\n\n'.join(x for x in b if x.strip() and not re.match(REBUT, x)); k['st'] = st or None
    if not st: k.pop('st')

def fiche(**k):
    if k['s'] in ('francais', 'histoire', 'geographie', 'emc'): k['e'] = recolle(k['e'])
    if k['s'] in ('histoire', 'geographie', 'emc'): range_hg(k)
    if re.search(r'-(langue|lecture)$', k['id']): k['g'] = [re.sub(r' est un.*', '', g) for g in k['g']]
    k['t'], k['ch'] = TITRES.get(k['id'], (None,))[0] or k['t'], (TITRES.get(k['id'], ()) + (None, None))[1] or k['ch']
    if k['id'] in THEMES and not k['ch']:
        k['g'] = THEMES[k['id']] + [g for g in k['g'] if g not in THEMES[k['id']]]
        k['ch'] = list(dict.fromkeys(MATHS[g] for g in k['g'] if g in MATHS))
    FICHES.append(k)

def slug(s):
    s = unicodedata.normalize('NFKD', s).encode('ascii', 'ignore').decode().lower()
    return re.sub(r'[^a-z0-9]+', '-', s).strip('-')

# ---------------------------------------------------------------- maths
MATHS = {
    'Fonctions': 'maths-fonctions-notion', 'Lecture graphique': 'maths-fonctions-notion', 'Probabilités': 'maths-probabilites',
    'Pythagore': 'maths-pythagore', 'Statistiques': 'maths-statistiques', 'Statidtiques': 'maths-statistiques', 'Calcul littéral': 'maths-calcul-litteral',
    'Programme de calculs': 'maths-calcul-litteral', 'Équations': 'maths-equations', 'Proportionnalité': 'maths-proportionnalite-pourcentages',
    'Pourcentages': 'maths-proportionnalite-pourcentages', 'Ratio': 'maths-proportionnalite-pourcentages', 'Volumes': 'maths-espace',
    "Géométrie dans l'espace": 'maths-espace', 'Coordonnées terrestres': 'maths-espace', 'Repérage': 'maths-espace', 'Thalès': 'maths-thales',
    'Agrandissement-réduction': 'maths-thales', 'Algorithmique-programmation': 'maths-scratch', 'Trigonométrie': 'maths-trigonometrie',
    'Arithmétique': 'maths-arithmetique', 'Aires et périmètres': 'maths-grandeurs', 'Vitesses': 'maths-grandeurs', 'Durées': 'maths-grandeurs',
    'Grandeurs composées': 'maths-grandeurs', 'Calcul numérique': 'maths-fractions-relatifs', 'Fractions': 'maths-fractions-relatifs',
    'Transformations': 'maths-transformations', 'Puissances': 'maths-puissances', 'Automatismes': 'maths-automatismes',
    'Triangles semblables': 'maths-triangles-semblables',
}
# Exercices sans thème à la source, étiquetés à la main après lecture de l'énoncé.
THEMES = {
    'm-2026-11-ameriquesud-1': ['Programme de calculs', 'Calcul littéral', 'Équations'],
    'm-2026-11-ameriquesud-2': ['Pythagore', 'Thalès', 'Trigonométrie'],
    'm-2026-11-ameriquesud-3': ['Volumes', 'Arithmétique', 'Fonctions', 'Équations'],
    'm-2026-11-ameriquesud-4': ['Transformations', 'Algorithmique-programmation'],
    'm-2026-11-ameriquesud-automatismes': ['Automatismes'],
    'm-2026-01-sujet0vb-1': ['Angles'], 'p-crpe-l3-2026-g1-ex3': ['Angles', 'Pythagore'], 'p-crpe-l3-2026-g1-ex5': ['Fractions'],
    'p-crpe-l3-2025-g1-ex4': ['Arithmétique', 'Fractions'], 'p-crpe-l3-2024-g4-ex5': ['Transformations', 'Angles'],
    'p-2023-g1-ex5': ['Tableur', 'Proportionnalité'], 'p-2023-g2-ex2': ['Quadrilatères'], 'p-2023-g2-ex5': ['Calcul littéral', 'Équations'],
    'p-2023-g2-ex6': ['Calcul littéral'], 'p-2022-g2-ex5': ['Calcul numérique', 'Numération'],
    'm-2021-06-ameriquenord-4': ['Algorithmique-programmation'], 'm-2017-11-ameriquesud-2': ['Thalès', 'Aires et périmètres'],
    'm-2015-03-caledonie-2': ['Angles'], 'm-2014-06-ameriquenord-4': ['Calcul numérique'], 'm-2014-11-ameriquesud-3': ['Calcul numérique'],
    'm-2014-06-asie-5': ['Thalès', 'Angles'], 'm-2014-06-metropole-1': ['Angles', 'Agrandissement-réduction'],
    'm-2014-03-caledonie-7': ['Calcul numérique'], 'm-2014-03-caledonie-8': ['Calcul numérique'], 'm-2014-06-polynesie-5': ['Pourcentages'],
    'm-2014-06-polynesie-7': ['Angles'], 'm-2013-11-ameriquesud-secours-6': ['Équations'],
}
MATHS.update({'Angles': 'maths-triangles-semblables', 'Quadrilatères': 'maths-triangles-semblables', 'Numération': 'maths-fractions-relatifs'})
MOIS = {'01': '', '04': 'avril', '05': 'mai', '06': 'juin', '07': 'juillet', '08': 'août', '09': 'septembre', '10': 'octobre', '11': 'novembre', '12': 'décembre'}

def maths(src):
    dico = open(src + '/dico.ts', encoding='utf8').read()
    png = {}
    for f in sorted(glob.glob(src + '/coop/sujets_decoupes/*/t*/png/dnb_*.png')):
        n = os.path.basename(f)[:-4]
        if n not in png or '/tex/' in f: png[n] = f
    for m in re.finditer(r"\n  (dnb_\w+): \{(.*?)\n  \}", dico, re.S):
        n, bloc = m.groups()
        tags = [(a or c).replace("\\'", "'").strip() for a, c in re.findall(r"'((?:[^'\\]|\\.)*)'|\"([^\"]*)\"", re.search(r'tags: \[(.*?)\]', bloc, re.S).group(1))]
        tags = [t[0].upper() + t[1:] for t in tags if t]
        if 'Hors programme' in tags or n not in png: continue
        lieu = re.search(r"lieu: (?:'((?:[^'\\]|\\.)*)'|\"([^\"]*)\")", bloc); lieu = (lieu.group(1) or lieu.group(2)).replace("\\'", "'")
        an, mois, num = n[4:8], n[9:11], n.split('_')[-1]
        zero = 'sujet0' in n
        ch = list(dict.fromkeys(MATHS[t] for t in tags if t in MATHS))
        defi = "Prise d'initiatives" in tags
        fiche(id='m-' + n[4:].replace('_', '-'), s='maths', y=int(an), m=MOIS.get(mois, ''),
              c=('Sujet de référence' if an == '2027' else 'Sujet zéro') + (' A' if n.count('sujet0va') else ' B') if zero else lieu,
              t='Automatismes' if num == 'automatismes' else 'Exercice ' + num, g=[t for t in tags if t != 'QCM' or 1], ch=ch,
              k='zero' if zero else 'officiel', n=3 if defi else 2, a=1 if defi else 0,
              e=IMG.ajoute(png[n], 'img/maths/%s.webp' % n[4:]), r=IMG.ajoute(png[n + '_cor'], 'img/maths/%s_cor.webp' % n[4:]) if n + '_cor' in png else '',
              o='apmep')

def approfondissement(src):
    # Énigmes de la Fédération française des jeux mathématiques (CC BY-SA 4.0)
    b = src + '/coop_ffjm/dist/'
    auj = datetime.date.today().isoformat()
    for x in json.load(open(b + 'manifest.json', encoding='utf8'))['exercices']:
        if x['id'] == 'introduction' or not x.get('pngCor') or x.get('releaseDate', '') > auj: continue
        i = slug(x['id'])
        fiche(id='j-' + i, s='maths', y=0, m='', c='FFJM', t=x['titre'], g=[x['categorie']], ch=[], k='enigme',
              n=min(3, 1 + x.get('etoiles', 1)), et=x.get('etoiles', 1), a=1,
              e=IMG.ajoute(b + x['png'], 'img/ffjm/%s.webp' % i), r=IMG.ajoute(b + x['pngCor'], 'img/ffjm/%s_cor.webp' % i), o='ffjm')
    # Concours de recrutement de professeurs des écoles, depuis 2022 (CC BY-SA)
    vus = set()
    for f in sorted(glob.glob(src + '/coop_crpe/202[2-6]/**/*.png', recursive=True)):
        n = os.path.basename(f)[:-4]
        m = re.match(r'(?:crpe_(l3|m2)_)?(20\d\d)_(g\d|sujet0)_(?:ex)?(\d)$', n)
        if not m or n in vus: continue
        cor = [c for c in (f[:-4] + '_cor.png', f[:-4] + '_corr.png') if os.path.exists(c)] or glob.glob(src + '/coop_crpe/**/' + n + '_cor*.png', recursive=True)
        if not cor: continue
        vus.add(n)
        niv, an, grp, num = m.groups()
        tex = glob.glob(src + '/coop_crpe/**/' + n + '.t[ey][xp]', recursive=True)
        txt = open(tex[0], encoding='utf8', errors='replace').read() if tex else ''
        tags, ch = themes_maths(txt)
        fiche(id='p-' + slug(n), s='maths', y=int(an), m='', c='Concours prof. des écoles',
              t=('Sujet zéro' if grp == 'sujet0' else 'Groupement ' + grp[1]) + (' (master)' if niv == 'm2' else '') + ' · Exercice ' + num,
              g=tags, ch=ch, k='concours', n=3, a=1,
              e=IMG.ajoute(f, 'img/crpe/%s.webp' % slug(n)), r=IMG.ajoute(cor[0], 'img/crpe/%s_cor.webp' % slug(n)), o='crpe')

def themes_maths(t):
    regles = [('Probabilités', r'probabilit'), ('Algorithmique-programmation', r'scratch|programme ci|script|blockinit'), ('Fonctions', r'fonction|courbe représentative|graphique'),
              ('Volumes', r'volume|pavé|cylindre|cône|pyramide|cm\^\{?3|\\cube|m\^3'), ('Statistiques', r'médiane|étendue|moyenne|histogramme|effectif'), ('Tableur', r'tableur|cellule'),
              ('Trigonométrie', r'cosinus|sinus|tangente|\\cos|\\sin|\\tan'), ('Pythagore', r'rectangle en|pythagore'), ('Thalès', r'parallèles?\b.*droites?|droites? .*parallèles?|thalès'),
              ('Pourcentages', r'\\%|pourcent|\bpour cent'), ('Arithmétique', r'divis|multiple|premiers?\b.*nombre|nombres? premiers?|pair\b'), ('Vitesses', r'vitesse|km/h|km\s*\\cdot|/h\b'),
              ('Calcul littéral', r'développer|factoriser|expression|en fonction de'), ('Équations', r'équation'), ('Transformations', r'symétrie|rotation|translation|homothétie'), ('Aires et périmètres', r'\baire\b|périmètre')]
    g = [n for n, r in regles if re.search(r, t, re.I)]
    return g, list(dict.fromkeys(MATHS[x] for x in g if x in MATHS))

# ---------------------------------------------------------------- physique-chimie
PC = {'Masse volumique': 'pc-etats-matiere', 'États': 'pc-etats-matiere', 'Solubilité': 'pc-etats-matiere', 'Molécules/Atomes': 'pc-atomes-molecules', 'Réaction chimique/physique': 'pc-transformations-chimiques',
      'Réaction acide-métal': 'pc-ions-ph', 'Ions/Tests': 'pc-ions-ph', 'pH': 'pc-ions-ph', 'Mouvements': 'pc-mouvement-vitesse', 'Vitesse': 'pc-mouvement-vitesse', 'Forces': 'pc-forces-gravitation',
      'Poids/masse': 'pc-forces-gravitation', 'Diagramme': 'pc-energie', 'Énergie cinétique/potentielle': 'pc-energie', 'Centrales': 'pc-energie', 'Énergies renouvelables': 'pc-energie', 'Efficacité/Rendement': 'pc-energie',
      'Énergie électrique': 'pc-puissance-energie-electrique', 'Puissance P=U×I': 'pc-puissance-energie-electrique', 'U I R et lois': 'pc-circuits-electriques', 'Schémas': 'pc-circuits-electriques', 'Lumière': 'pc-signaux', 'Ondes sonores': 'pc-signaux'}

def entete(t):
    m = re.match(r'---\n(.*?)\n---\n?(.*)', t.replace('\r', ''), re.S)
    h, corps = m.groups()
    v = lambda k: re.search(r'^%s:\s*(.*)$' % k, h, re.M)
    liste = lambda k: json.loads(v(k).group(1)) if v(k) else []
    return v('titre').group(1).strip().strip('"'), int(v('annee').group(1).strip().strip('"')), liste('themes'), corps

def md_pc(t, dossier, prefixe):
    def im(m):
        f = os.path.join(dossier, m.group(1).strip().split(' "')[0].replace('%20', ' '))
        if not os.path.exists(f) or f.endswith('.emf'): return ''
        sep = '' if '|' in t[t.rfind('\n', 0, m.start()) + 1:m.start()] else '\n\n'   # image dans un tableau : pas de saut de ligne
        return sep + IMG.ajoute(f, 'img/physique/%s-%s.webp' % (prefixe, slug(os.path.basename(f).rsplit('.', 1)[0]))) + sep
    t = re.sub(r'!\[[^\]]*\]\(([^)]*)\)', im, t)
    t = re.sub(r'<(https?://[^>]+)>', r'\1', t)
    t = re.sub(r'<br\s*/?>', ' ', t); t = re.sub(r'</?u>', '__', t)
    t = re.sub(r'<sub>(.*?)</sub>', r'$_{\\text{\1}}$', t); t = re.sub(r'<sup>(.*?)</sup>', r'$^{\\text{\1}}$', t)
    t = html.unescape(re.sub(r'</?[a-z][^>]*>', '', t))
    t = re.sub(r'\$\\[Bb]ox\$|\$\\square\$', '☐', t)
    t = re.sub(r'^#{1,6} ', '### ', t, flags=re.M)
    t = re.sub(r'^(\s*)[*+] ', r'\1- ', t, flags=re.M)
    t = re.sub(r'\\([_*#\[\]()<>-])(?![a-zA-Z{\[])', r'\1', t) if '\\[' not in t else t
    t = re.sub(r'\$ *= *\$', '=', t)                       # « $= $ » isolé
    t = re.sub(r'(\\[a-z]+\{[^{}$]*) *\$ *\\', r'\1 \\', t)  # « \frac{1$ \times »
    t = re.sub(r'\n{3,}', '\n\n', t)
    return t.strip()

def coupe_centre(titre):
    t = re.sub(r'\s+-{1,2}\s*|\s*--\s*', ' – ', titre)
    if ' – ' not in t: t = t.replace(' : ', ' – ', 1)
    for a, b in (('Metropole', 'Métropole'), ('Serie ', 'Série '), ('professionelle', 'professionnelle'), ('Sujet Métropole', 'Métropole'), ('Le pompiers', 'Les pompiers'), ('de l air', "de l'air"), ('glacières', 'glaciaires')): t = t.replace(a, b)
    morceaux = [x.strip() for x in t.split(' – ') if x.strip()]
    geo = r'm[ée]tropole|antilles|guyane|r[ée]union|mayotte|polyn|asie|am[ée]rique|centres? [ée]trangers|pondich|liban|cal[ée]donie|sujet z[ée]ro|s[ée]rie|septembre|juin|juillet|chili|argentine|wallis|dnb blanc|groupement|br[ée]sil|maroc|afrique|dnb nouvelle|[ée]mirats|inde|remplacement|secours|zone'
    lieu, sujet = [], []
    for x in morceaux: (lieu if re.search(geo, x, re.I) and not sujet else sujet).append(x)
    if not sujet: sujet = ['Exercice de physique-chimie']
    return ' · '.join(lieu) or 'DNB', ' – '.join(sujet)

UNITES = set('kg g mg L mL dL W kW MW A mA V kV J kJ MJ Wh kWh m cm mm km s h min N Hz kHz m/s km/h g/L g/mL m² m³ m^2 m^3 t . , ; : % °C'.split())

def refait_formules(l):
    """replace les « $ » d'une ligne où ils sont mal placés dans le fichier d'origine"""
    hors = re.sub(r'\$[^$]+\$', ' ', l)
    if not ('$' in hors or re.search(r'\\[a-zA-Z]{2,}|[_^]\{|\}', hors)): return l
    brut = re.sub(r'\*\*', '', l.replace('$', ''))
    brut = re.sub(r'\s+', ' ', brut).strip(); out, grp, prof = [], [], 0
    def vide():
        fin = []
        while grp and grp[-1] in UNITES: fin.insert(0, grp.pop())
        g = ' '.join(grp)
        if re.search(r'\\[a-zA-Z]|[_^{]', g):
            m = re.match(r'(- )?(.*)$', g); out.append((m.group(1) or '') + '$' + m.group(2) + '$')
        elif g: out.append(g)
        out.extend(fin); grp.clear()
    for w in brut.split(' '):
        maths = prof > 0 or re.search(r'[\\{}_^=]', w) or re.fullmatch(r'[-+×/().,:;<>≈]+|[\d.,/]+|[A-Za-zλρΔ]{1,2}|\([A-Za-z]\)', w)
        if maths and not (prof == 0 and w in ('de', 'Il', 'il', 'en', 'et', 'Le', 'La', 'le', 'la', 'Ce', 'ce', 'On', 'on', 'Je', 'je', 'un', 'du', 'ou', 'où', 'Ec', 'à', 'a', 'se', '|', ':', '-')): grp.append(w)
        else: vide(); out.append(w)
        prof = max(0, prof + w.count('{') - w.count('}'))
    vide()
    return ' '.join(out) + ('  ' if l.endswith('  ') else '')

def propre_pc(md):
    """répare les petits accidents de gras, de titres et de formules des fichiers d'origine"""
    md = re.sub(r'\*{3,}', '**', re.sub(r'\*{4}', '**', re.sub('[\u200b\u200c\ufeff]', '', md).replace('\xa0', ' ')))
    out = []
    for bloc in md.split('\n\n'):
        lignes, ouvert = [], False
        for l in bloc.split('\n'):
            l = refait_formules(re.sub(r'\*\*\s*\*\*', '', l))
            if ouvert: l = '**' + l
            if l.count('**') % 2 and re.search(r'\s\*\*\s*$', l) and not ouvert and not l.startswith('**'): l = re.sub(r'\s*\*\*\s*$', '', l)
            ouvert = l.count('**') % 2 == 1
            if ouvert: l = l.rstrip() + '**'
            # « ** mot ** » : les espaces passent à l'extérieur du gras
            part = l.split('**')
            for i in range(1, len(part) - 1, 2):
                x = part[i]; part[i - 1] += ' ' * (x[:1] == ' '); part[i + 1] = ' ' * (x[-1:] == ' ') + part[i + 1]; part[i] = x.strip()
            l = ''.join(x if i % 2 == 0 else ('**' + x + '**' if x else '') for i, x in enumerate(part))
            l = re.sub(r'^(Question \d+(?:\.\d+)?\.? ?(?:\([^)]*\))?\.?)(?=\s)', r'**\1**', l)
            lignes.append(l.rstrip() if l.endswith(' ') and not l.endswith('  ') else l)
        out.append('\n'.join(lignes))
    md = re.sub(r'^\s*#+ *\**\s*(correction|corrig[ée])\s*\**\s*\n', '', '\n\n'.join(out), flags=re.I)
    md = re.sub(r'\*\*(Question [\d.]+) +\*\*', r'**\1**', md)
    # coquille du corrigé d'origine : 2,7 g = 0,0027 kg
    return md.replace('0,0057 \\times 9,8', '0,0027 \\times 9,8')

def physique(src):
    vus = {}
    for f in sorted(glob.glob(src + '/pc/DNB-Sciences-physiques/*/Sujet.md')):
        d = os.path.dirname(f)
        titre, an, th, corps = entete(open(f, encoding='utf8').read())
        lieu, sujet = coupe_centre(titre)
        i = 'c-%d-%s' % (an, slug(lieu + ' ' + sujet)[:60])
        while i in vus: i += '-b'
        vus[i] = 1
        corps = re.sub(r'^\s*#+ .*\n', '', corps.lstrip(), count=1) if titre.split()[0].lower() in corps.lstrip()[:60].lower() else corps
        cor = d + '/correction.md'
        r = open(cor, encoding='utf8').read() if os.path.exists(cor) else ''
        r = re.sub(r'^\s*---\n.*?\n---\n', '', r, flags=re.S); r = re.sub(r'^\s*#+ *Correction\s*\n', '', r)
        k = 'blanc' if re.search('blanc', titre, re.I) else 'zero' if re.search(r'z[ée]ro', titre, re.I) else 'officiel'
        fiche(id=i, s='physique', y=an, m='', c=lieu, t=sujet[0].upper() + sujet[1:], g=th, ch=list(dict.fromkeys(PC[x] for x in th if x in PC)), k=k, n=2, a=0,
              e=propre_pc(md_pc(corps, d, i[2:])), r=propre_pc(md_pc(r, d, i[2:])), o='pc')

# ---------------------------------------------------------------- PDF officiels
CENTRES = {'metropole': 'Métropole', 'amerique-du-nord': 'Amérique du Nord', 'amerique-du-sud': 'Amérique du Sud', 'antilles-guyane': 'Antilles-Guyane', 'asie': 'Asie',
           'centres-etrangers': 'Centres étrangers', 'nouvelle-caledonie': 'Nouvelle-Calédonie', 'polynesie': 'Polynésie', 'mayotte-reunion': 'Mayotte-Réunion'}
ORDRE = list(CENTRES)

def sujets(base, matiere):
    import pymupdf
    gardes = []
    for c in ORDRE:
        for an in range(2022, 2027):
            f = '%s/fm/brevet-%s-%s-%d-sujet.pdf' % (base, matiere, c, an)
            if not os.path.exists(f): continue
            d = pymupdf.open(f); t = '\n'.join(p.get_text() for p in d)
            brut = re.sub(r'\s+', '', re.sub(r'\b2\d[A-Z]{3,}\w*', '', t))
            if len(brut) < 500: continue
            grammes = {brut[i:i + 12] for i in range(len(brut) - 12)}   # même sujet sous un autre centre ?
            if any(a == an and len(b & grammes) > .8 * min(len(b), len(grammes)) for a, b in gardes): continue
            gardes.append((an, grammes))
            url = FM + '%s/annees/annee-%d/%s/sujet-et-correction/' % (matiere, an, c)
            yield dict(f=f, d=d, c=c, y=an, url=url + os.path.basename(f), cor=f.replace('-sujet', '-correction'), curl=url + 'corrige/' + os.path.basename(f).replace('-sujet', '-correction'))

BRUIT = re.compile(r'^(\d\d ?[A-Z]{3,}\w*.*|DNB.*|.*\bpage (\d+)( ?/ ?| sur )\d+.*|\d+ ?/ ?\d+|-?\d+-?|Afin de respecter.*|composition, citer.*|[ée]tablissement\.?|.*camarade ou celui de votre.*|citer (un|votre) nom.*|Page \d+.*|.*freemaths.*|Cette feuille doit.*|Ne pas inscrire.*|.*distinctif sur l.annexe.*|\*+|TOURNER? LA PAGE.*|[.…_ ]{8,})$', re.I)

def lignes(page):
    """Lignes de texte d'une page, avec __mots soulignés__."""
    traits = [d['rect'] for d in page.get_drawings() if d['rect'].height < 2.2 and 4 < d['rect'].width < 520]
    mots = {}
    for w in page.get_text('words'): mots.setdefault((w[5], w[6]), []).append(w)
    rangs = []
    for ws in sorted(mots.values(), key=lambda ws: (min(w[1] for w in ws), ws[0][0])):
        y = sum((w[1] + w[3]) / 2 for w in ws) / len(ws)
        if rangs and abs(rangs[-1][0] - y) < 4: rangs[-1][1].extend(ws)
        else: rangs.append([y, list(ws)])
    out = []
    for _, ws in rangs:
        ws.sort(key=lambda w: w[0]); s = []; actif = False
        for w in ws:
            u = any(r.y0 > w[1] + (w[3] - w[1]) * .6 and r.y0 < w[3] + 2.5 and min(r.x1, w[2]) - max(r.x0, w[0]) > .6 * (w[2] - w[0]) for r in traits)
            t = w[4].replace('_', ' ').replace('*', '∗')
            if u and not actif: t = '__' + t
            if actif and not u: s[-1] += '__'
            actif = u; s.append(t)
        if actif: s[-1] += '__'
        t = re.sub(r'\s+', ' ', ' '.join(s)).strip()
        t = re.sub(r'__([ ,.;:]*)__', r'\1', t)
        out.append(dict(x0=min(w[0] for w in ws), x1=max(w[2] for w in ws), y0=min(w[1] for w in ws), y1=max(w[3] for w in ws), t=t))
    return out

def net(t): return t.replace('__', '').strip()

def toutes(d):
    L = []
    for i, p in enumerate(d):
        for l in lignes(p):
            if not net(l['t']) or BRUIT.match(net(l['t'])): continue
            l['p'] = i; L.append(l)
    return L

DEBUT = re.compile(r'^(\d{1,2} ?[.)–-] ?|[a-hA-H] ?[.)] |[-–•▪●o☐□⎯—] |[\uf000-\uf0ff] ?|Document|Questions? ?:?$|Sujet|Partie|I{1,3}[.)-]|Texte|Image|Situation|SITUATION|Pour vous aider|Vous (traiterez|r[ée]digerez|pr[ée]senterez|commencerez)|«)', re.I)

def assemble(L):
    """Recolle les lignes en paragraphes, sans toucher aux mots."""
    if not L: return ''
    droite = max(l['x1'] for l in L)
    P = []; prec = None
    for l in L:
        t = l['t']; n = net(t)
        neuf = prec is None or l['p'] != prec['p'] and not (prec['x1'] > droite - 90 and re.match(r'[a-zà-ÿ(]', n)) or DEBUT.match(n) and not (prec['x1'] > droite - 25 and re.match(r'«|o ', n)) \
            or (l['p'] == prec['p'] and l['y0'] - prec['y1'] > 7) or prec['x1'] < droite - 110
        if neuf: P.append(t)
        else: P[-1] += ' ' + t
        prec = l
    out = []
    for p in P:
        p = p.replace('__ __', ' ')
        p = re.sub(r'^(__)?(\d{1,2}) ?[.)–-] ?', lambda m: '**%s.** ' % m.group(2) + (m.group(1) or ''), p)
        p = re.sub(r'^(__)?([a-hA-H]) ?[.)] ', lambda m: '**%s)** ' % m.group(2).lower() + (m.group(1) or ''), p)
        p = re.sub(r'^(?:[-–•▪●⎯—]|o(?= )|[\uf000-\uf0ff]) ?', '- ', p)
        out.append(p.strip())
    return '\n\n'.join(out)

def cherche(L, motif, debut=0):
    r = re.compile(motif, re.I)
    for i in range(debut, len(L)):
        if r.search(net(L[i]['t'])): return i
    return None

DOMAINE_PUBLIC = r'marivaux|daudet|dumas|zola|la fontaine|george sand|\bsand\b|moli[èe]re|racine|[ée]sope|victor hugo|maupassant|flaubert|balzac|jules verne|baudelaire|rimbaud|verlaine|oscar wilde|dickens|conan doyle|apollinaire|proust|rostand'

def source(o, nom, extra=''): return dict(u=o['url'], n=nom + extra)

def francais(base):
    for o in sujets(base, 'francais-grammaire'):
        L = toutes(o['d']); an, c = o['y'], CENTRES[o['c']]
        a = cherche(L, r'^(I[.\s-]*)?compr[ée]hension.*interpr[ée]tation.*\(?\d+ ?points|^(I[.\s-]*)?compr[ée]hension et comp[ée]tences d.interpr[ée]tation \(', 0)
        if a is None:
            cand = [i for i, l in enumerate(L) if re.search(r'compr[ée]hension', net(l['t']), re.I) and l['p'] > 1]; a = cand[-1] if cand else None
        g = cherche(L, r'^(II[.\s-]*|I[.\s-]*|B[.\s-]*)?grammaire et comp[ée]tences linguistiques', (a or 0) + 3)
        ref = [l for l in L[:a or 0] if re.search(r',.*\b(1[4-9]|20)\d\d\b', net(l['t'])) and l['p'] >= 1]
        oeuvre = OEUVRES.get('%d-%s' % (an, o['c']), net(ref[0]['t']) if ref else '')
        pdom = bool(re.search(DOMAINE_PUBLIC, oeuvre, re.I))
        texte = ''
        if pdom:
            # Texte du domaine public : on montre la page, coupée après la référence (les photos de tiers restent dans le PDF).
            fin = ref[0]
            for p in range(1, fin['p'] + 1):
                if re.search('assurez-vous', o['d'][p].get_text()): continue
                texte += IMG.ajoute(o['f'], 'img/francais/%d-%s-texte%d.webp' % (an, o['c'], p), p, fin['y1'] + 6 if p == fin['p'] else None) + '\n\n'
        lien = '> 📖 Le %s se trouve dans le [sujet officiel (PDF)](%s)%s. Ouvre-le avant de répondre.\n\n' % ('texte et l’image se trouvent' if 0 else 'document iconographique' if pdom else 'texte', o['url'], '' if pdom else (' : *%s*' % oeuvre.strip('.') if oeuvre and len(oeuvre) < 140 else ''))
        if a is not None and g is not None and g > a:
            fiche(id='f-%d-%s-lecture' % (an, o['c']), s='francais', y=an, m='', c=c, t='Compréhension et interprétation', g=['Compréhension', oeuvre.split(',')[0].strip('B- ') if oeuvre else ''], ch=['fr-comprehension'], k='officiel', n=2, a=0,
                  e=lien + texte + assemble(L[a + 1:g]), r='', o='dnb', u=o['url'])
        if g is not None:
            corps = assemble(L[g + 1:])
            ch = ['fr-reecriture']
            for motif, cible in ((r'classe|nature', 'fr-classes-grammaticales'), (r'fonction', 'fr-fonctions'), (r'pr[ée]fixe|formation|famille|synonyme|radical|sens d', 'fr-lexique'), (r'proposition', 'fr-phrase-complexe'), (r'temps|mode', 'fr-conjugaison-indicatif'), (r'participe|accord', 'fr-accords')):
                if re.search(motif, corps, re.I): ch.append(cible)
            fiche(id='f-%d-%s-langue' % (an, o['c']), s='francais', y=an, m='', c=c, t='Grammaire et réécriture', g=['Grammaire', 'Réécriture'], ch=ch, k='officiel', n=2, a=0,
                  e='> Le texte complet est dans le [sujet officiel (PDF)](%s) ; les passages utiles sont cités dans les questions.\n\n' % o['url'] + corps, r='', o='dnb', u=o['url'])
    for o in sujets(base, 'francais-redaction'):
        L = toutes(o['d']); an, c = o['y'], CENTRES[o['c']]
        a = cherche(L, r'^(vous traiterez|traitez).*(sujets?|choix)') 
        if a is None: a = cherche(L, r'^sujet d.imagination|^sujet de r[ée]flexion|^sujet [AB1]')
        if a is None: print('rédaction ?', o['f']); continue
        fiche(id='f-%d-%s-redaction' % (an, o['c']), s='francais', y=an, m='', c=c, t='Rédaction (au choix)', g=['Rédaction', 'Imagination', 'Réflexion'], ch=['fr-redaction-imagination', 'fr-redaction-reflexion'], k='officiel', n=3, a=0,
              e='> Les deux sujets prolongent le texte étudié : [sujet officiel de la session](%s).\n\n' % o['url'].replace('redaction', 'grammaire') + assemble(L[a:]), r='', o='dnb', u=o['url'])
    for o in sujets(base, 'francais-dictee'):
        L = toutes(o['d']); an, c = o['y'], CENTRES[o['c']]
        cons = [k for k, l in enumerate(L) if re.match(r'consignes ?:$', net(l['t']), re.I)]
        titre = [k for k, l in enumerate(L) if re.match(r'dict[ée]e$', net(l['t']), re.I)]
        if cons and titre and titre[-1] + 3 < cons[-1]: L = L[:cons[-1]]   # consignes placées après le texte
        fin = len(L)
        # Le texte dicté est le dernier bloc du document, après les consignes au surveillant.
        i = fin - 1
        dep = max([k for k, l in enumerate(L) if re.search(r'^(\d\. |[-•\uf0b7] )|surveillant|avant cette relecture|une ligne sur deux|seront avertis|liaisons|\btableau\b|premi[èe]re partie|^dict[ée]e$|pr[ée]cise|retour [àa] la ligne|on (fera|inscrira|demandera|ne r[ée]pondra)|\boral\b|^[ée]crire aussi', net(l['t']), re.I)] or [0])
        bloc = L[dep + 1:]
        refs = [l for l in L if re.search(r'\b(1[4-9]|20)\d\d\b|avant J', net(l['t'])) and l['p'] >= 1 and not re.search('SESSION', l['t'])]
        while bloc and (bloc[0] in refs and len(bloc) > 4 or len(net(bloc[0]['t'])) < 25 and not re.search(r'[.,;]$', net(bloc[0]['t'])) and len(bloc) > 5): bloc = bloc[1:]
        ref = net(bloc[-1]['t']) if bloc and bloc[-1] in refs else (net(refs[-1]['t']) if refs else '')
        corps = bloc[:-1] if bloc and bloc[-1] in refs else bloc
        texte = re.sub(r'\s*\n\n\s*', '\n', assemble(corps)).replace('__', '')
        if len(texte) < 300 or len(texte) > 1400: print('dictée ?', o['f'], len(texte)); continue
        if 'aménagée' in ''.join(l['t'] for l in L) or any(f.get('d') and f['r'][:80] == texte[:80] for f in FICHES): continue
        fiche(id='f-%d-%s-dictee' % (an, o['c']), s='francais', y=an, m='', c=c, t='Dictée', g=['Dictée'], ch=['fr-dictee', 'fr-accords'], k='officiel', n=2, a=0,
              e='Écoute la dictée, écris sur ta feuille une ligne sur deux, relis-toi, puis affiche le texte pour te corriger. Au brevet, elle dure 20 minutes et vaut 10 points sur 100.', r=texte + '\n\n*' + REFS.get('%d-%s' % (an, o['c']), ref.strip('-•\uf0b7 .*')) + '*', d=1, o='dnb', u=o['url'])

OEUVRES = {'2023-metropole': 'George Sand, Histoire de ma vie, 1855', '2026-metropole': 'Blaise Cendrars, L’Homme foudroyé, 1945', '2023-asie': 'Jean-Philippe Toussaint, L’instant précis où Monet entre dans l’atelier, 2022',
    '2024-asie': 'Louis Aragon, Les Adieux et autres poèmes, 1982', '2025-asie': 'Salma Kojok, Noir Liban, 2023', '2022-polynesie': 'Titaua Porcher, Hina, Maui et compagnie, 2018', '2026-antilles-guyane': 'Bérénice Pichat, La Petite Bonne, 2024'}
REFS = {'2025-centres-etrangers': 'D’après Molière, Premier placet au roi, sur la comédie du Tartuffe, 1664', '2025-polynesie': 'Surf Session, n° 393, 2021', '2026-polynesie': 'D’après l’ouvrage de Henri Hiro, Pehepehe i taʻu nūnaʻa, 1990'}

HG = [('hist-premiere-guerre', r'premi[èe]re guerre|1914-1918|tranch|poilu|grande guerre'), ('hist-totalitarismes', r'totalit|nazi|stalin|hitler|front populaire|d[ée]mocraties? fragilis|entre-deux'), ('hist-seconde-guerre', r'(deuxi[èe]me|seconde) guerre|an[ée]antissement|g[ée]nocide|shoah'),
      ('hist-france-occupee', r'vichy|r[ée]sistance|occup[ée]e|collaboration|france libre'), ('hist-decolonisation', r'ind[ée]pendance|d[ée]colonis|coloni'), ('hist-guerre-froide', r'guerre froide|bipolaire|berlin|cuba'), ('hist-construction-europeenne', r'projet europ|construction europ|CEE|maastricht'),
      ('hist-monde-apres-1989', r'apr[èe]s 1989|depuis 1989|11 septembre|multipolaire|enjeux et conflits'), ('hist-refondation-republique', r'1944-1947|refonder|lib[ée]ration'), ('hist-ve-republique', r'(v|5)e r[ée]publique|de gaulle|gaullienne|alternance|cohabitation|mitterrand|constitution de 1958'), ('hist-societe-1950-1980', r'soci[ée]t[ée].*(1950|1960|ann[ée]es)|femmes|jeunesse|immigration')]
GEO = [('geo-aires-urbaines', r'aires? urbaines?|urbain|m[ée]tropolis'), ('geo-espaces-productifs', r'productif'), ('geo-faible-densite', r'faible densit|ruraux|montagne'), ('geo-amenagement', r'am[ée]nag'), ('geo-outre-mer', r'ultra-?marin|outre-mer'), ('geo-union-europeenne', r'union europ'), ('geo-france-europe-monde', r'dans le monde|influence|puissance|mondialisation|indopacifique')]
EMC = [('emc-engagement', r'engage|b[ée]n[ée]vol|associat|service civique'), ('emc-defense-paix', r'd[ée]fense|arm[ée]e|commémor|service national|11 novembre|s[ée]curit[ée] (?!sociale)|cyber'), ('emc-droit-justice', r'justice|droits?\b|loi\b|discrimin|[ée]galit|handicap|harc[èe]l'), ('emc-democratie-citoyennete', r'd[ée]mocrat|citoyen|vote|[ée]lect|d[ée]put|nationalit|m[ée]dias?|information'), ('emc-valeurs-republique', r'valeur|symbole|la[ïi]cit|fraternit|libert')]

def trouve(regles, t, defaut, n=2): return ([c for c, r in regles if re.search(r, t, re.I)] or [defaut])[:n]

ANNEXES = {'2022-amerique-du-sud': [5], '2022-asie': [5], '2022-amerique-du-nord': [5], '2023-amerique-du-nord': [4, 5], '2024-amerique-du-nord': [7], '2023-asie': [5], '2026-asie': [7]}   # pages repérées à la main

def hgemc(base):
    for o in sujets(base, 'histoire-geographie-emc'):
        L = toutes(o['d']); an, c = o['y'], CENTRES[o['c']]; ident = '%d-%s' % (an, o['c'])
        c1 = [i for i, l in enumerate(L) if re.match(r'exercice 1\b(?!\s*\d+ points)', net(l['t']), re.I) and l['p'] >= 1]
        c2 = [i for i, l in enumerate(L) if re.match(r'exercice 2\b(?!\s*\d+ points)', net(l['t']), re.I) and l['p'] >= 1]
        c3 = [i for i, l in enumerate(L) if re.match(r'exercice 3\b(?!.*\)\s*\d+ points)|sous-[ée]preuve d.enseignement moral', net(l['t']), re.I) and l['p'] >= 2]
        if not (c1 and c2 and c3): print('hg ?', o['f'], c1, c2, c3); continue
        i1, i2, i3 = c1[-1], c2[-1], [x for x in c3 if x > c2[-1]][0] if [x for x in c3 if x > c2[-1]] else c3[-1]
        lien = '> 📄 Les documents (textes, cartes, affiches) sont dans le [sujet officiel (PDF)](%s). Garde-le ouvert à côté.\n\n' % o['url']
        def analyse(a, b, emc):
            bloc = L[a:b]
            titre = next((net(l['t']) for l in bloc if re.match(r'(histoire|g[ée]ographie)\b|situation pratique', net(l['t']), re.I) and len(net(l['t'])) > 12), '')
            docs = [net(l['t']) for l in bloc if re.match(r'documents?( \d)? ?[:.–-] ?\S', net(l['t']), re.I)]
            q = [i for i, l in enumerate(bloc) if re.match(r'questions?\b ?:?$', net(l['t']), re.I)]
            if not q: q = [i - 1 for i, l in enumerate(bloc) if re.match(r'1 ?[.)] ', net(l['t'])) and i > 5][:1]
            if not q: return None
            fin = [i for i, l in enumerate(bloc) if i > q[0] and re.match(r'annexe|attention', net(l['t']), re.I)]
            return titre, docs, assemble(bloc[q[0] + 1:fin[0] if fin else None])
        r = analyse(i1, i2, 0)
        if r:
            t = r[0]; geo = bool(re.match('g', t, re.I)) or not t and 'ographie' in net(L[i1]['t'])
            fiche(id='h-%s-documents' % ident, s='geographie' if geo else 'histoire', y=an, m='', c=c, t='Analyse de documents', st=re.sub(r'^\w+\W+', '', t), g=['Analyse de documents'],
                  ch=trouve(GEO if geo else HG, t + ' '.join(r[1]) + r[2], 'geo-reperes' if geo else 'hist-reperes'), k='officiel', n=2, a=0,
                  e=lien + ('**%s**\n\n' % t if t else '') + ''.join('- %s\n' % x for x in r[1]) + '\n' + r[2], r='', o='dnb', u=o['url'])
        else: print('hg ex1 ?', o['f'])
        bloc = L[i2:i3]
        titre = next((net(l['t']) for l in bloc if re.match(r'(histoire|g[ée]ographie)\b', net(l['t']), re.I)), '')
        rep = next((i for i, l in enumerate(bloc) if i > 2 and re.match(r'(2 ?[.)–-]|partie 2)', net(l['t']), re.I)), None)
        dc = [l for l in bloc[1:rep] if not re.match(r'(1 ?[.)–-] ?)?d[ée]veloppement construit|(histoire|g[ée]ographie)\b|g[ée]ographiques|historiques|utiliser des rep|\(\d+ points', net(l['t']), re.I)]
        dct = assemble(dc); geo = bool(re.match('g', titre, re.I)) or (not titre and bool(re.search('g[ée]ographi', net(bloc[0]['t'] + bloc[1]['t']), re.I)))
        if len(dct) > 60:
            fiche(id='h-%s-redaction' % ident, s='geographie' if geo else 'histoire', y=an, m='', c=c, t='Développement construit', st=re.sub(r'^\w+\W+', '', titre), g=['Développement construit'],
                  ch=trouve(GEO if geo else HG, dct, None, 2) if any(re.search(x[1], dct, re.I) for x in (GEO if geo else HG)) else trouve(GEO if geo else HG, titre, 'geo-reperes' if geo else 'hist-reperes'), k='officiel', n=3, a=0,
                  e=('**%s**\n\n' % titre if titre else '') + dct, r='', o='dnb', u=o['url'])
        else: print('dc ?', o['f'], dct)
        # Repères : consignes, puis page(s) d'annexe à compléter (frise ou fond de carte)
        ann = sorted({l['p'] for l in L if re.search(r'^annexe\b|rendre (avec|en fin)|[àa] rendre', net(l['t']), re.I) and l['p'] > L[i2]['p']})
        ann = [p for p in ann if len(o['d'][p].get_text()) < 1800 and not re.search(r'sous-[ée]preuve|exercice [23]', o['d'][p].get_text(), re.I)]
        ann = ANNEXES.get(ident, ann)
        rt = assemble(bloc[rep + 1:]) if rep is not None else ''
        if ann or len(rt) > 90:
            im = ''.join('\n\n' + IMG.ajoute(o['f'], 'img/hgemc/%s-annexe%d.webp' % (ident, p + 1), p) for p in ann)
            fiche(id='h-%s-reperes' % ident, s='geographie' if geo else 'histoire', y=an, m='', c=c, t='Repères ' + ('géographiques' if geo else 'historiques'), g=['Repères'], ch=['geo-reperes' if geo else 'hist-reperes'], k='officiel', n=1, a=0,
                  e=(lien if not ann or ident == '2023-asie' else '') + rt + im, r='', o='dnb', u=o['url'])
        r = analyse(i3, len(L), 1)
        if r:
            t = r[0]
            fiche(id='h-%s-emc' % ident, s='emc', y=an, m='', c=c, t='Enseignement moral et civique', st=re.sub(r'^situation pratique\W+', '', t, flags=re.I), g=['Situation pratique'], ch=trouve(EMC, t, None) if any(re.search(x[1], t, re.I) for x in EMC) else trouve(EMC, r[2], 'emc-valeurs-republique'), k='officiel', n=2, a=0,
                  e=lien + ('**%s**\n\n' % t if t else '') + ''.join('- %s\n' % x for x in r[1]) + '\n' + r[2], r='', o='dnb', u=o['url'])
        else: print('emc ?', o['f'])

def langues(base):
    for mat, s, pre, ch in (('anglais', 'anglais', 'en', 'culture'), ('espagnol', 'espagnol', 'es', 'culture')):
        for o in sujets(base, mat):
            an, c = o['y'], CENTRES[o['c']]; d = o['d']; pages = []; txt = [p.get_text() for p in d]
            pd = bool(re.search(DOMAINE_PUBLIC, '\n'.join(txt), re.I))
            for i, t in enumerate(txt):
                utile = re.sub(r'[.…_\s]+', '', t)
                if re.search(r'freemaths', t, re.I) and len(utile) < 250 or re.search(r'assurez-vous|Dur[ée]e|DUREE|NOM :', t) or len(utile) < 260: continue
                consigne = re.search(r'VRAI|cochez|entourez|relevez|r[ée]pondez|compr[ée]hension d.un|compl[ée]tez|expression [ée]crite|r[ée]digez|reliez|marca la|cita\b|justifica|expresi[óo]n|expression personnelle|compr[ée]hension', t, re.I)
                if consigne or pd: pages.append(i)
            if not pages: print('langue ?', o['f']); continue
            im = '\n\n'.join(IMG.ajoute(o['f'], 'img/langues/%s-%d-%s-%d.webp' % (pre, an, o['c'], i + 1), i) for i in pages)
            r = ''
            if os.path.exists(o['cor']):
                import pymupdf
                k = pymupdf.open(o['cor']); kt = [p.get_text() for p in k]
                if len(re.sub(r'\s', '', ''.join(kt))) > 800:
                    r = '\n\n'.join(IMG.ajoute(o['cor'], 'img/langues/%s-%d-%s-cor%d.webp' % (pre, an, o['c'], i + 1), i) for i, t in enumerate(kt) if not (re.search('freemaths', t, re.I) and len(t) < 400))
            fiche(id='l-%s-%d-%s' % (pre, an, o['c']), s=s, y=an, m='', c=c, t='Compréhension et expression écrites', g=['Compréhension écrite', 'Expression écrite'], ch=['%s-expression' % pre, '%s-culture' % pre, '%s-vocabulaire' % pre], k='officiel', n=2, a=0,
                  e=('' if pd else '> 📖 Le texte à lire est dans le [sujet officiel (PDF)](%s). Lis-le deux fois avant de répondre.\n\n' % o['url']) + im, r=r, o='dnb', u=o['url'])

SVT = {'Biodiversité': 'svt-ressources-ecosystemes', 'Impact humain': 'svt-ressources-ecosystemes', 'Ressources naturelles': 'svt-ressources-ecosystemes', 'Classification et Évolution': 'svt-evolution', 'Dynamique interne (Séismes/Volcans)': 'svt-tectonique-risques', 'Risques naturels': 'svt-tectonique-risques', 'Climat et Météorologie': 'svt-meteo-climat', 'Cellule': 'svt-nutrition-organismes', 'Système immunitaire (Microbes)': 'svt-immunite', 'Génétique (ADN/Allèles)': 'svt-genetique', 'Système digestif': 'svt-digestion-effort', 'Sport et Santé': 'svt-digestion-effort', 'Système cardiorespiratoire': 'svt-digestion-effort', 'Reproduction': 'svt-reproduction-vivant', 'Puberté et Reproduction': 'svt-reproduction-humaine', 'Système nerveux': 'svt-systeme-nerveux'}
SVTR = [('svt-immunite', r'bact[ée]rie|virus|vaccin|anticorps|immunit|antibioti|infect|paludisme'), ('svt-genetique', r'all[èe]le|chromosome|\bADN\b|g[èe]ne'), ('svt-tectonique-risques', r's[ée]isme|volcan|plaque|magma|tsunami|g[ée]otherm'), ('svt-systeme-nerveux', r'nerveu|cerveau|neurone|c[ée]r[ée]bral'), ('svt-digestion-effort', r'effort|musc|digest|respirat'), ('svt-reproduction-humaine', r'contracep|ut[ée]rus|pubert|ovaire|f[ée]condation in|testicule'), ('svt-reproduction-vivant', r'reproduct|f[ée]condation|pollinis'), ('svt-meteo-climat', r'climat|cyclone|temp[ée]rature moyenne|effet de serre|m[ée]t[ée]o|pr[ée]cipitation'), ('svt-evolution', r'[ée]volution|parent[ée]|esp[èe]ces? inva|s[ée]lection naturelle'), ('svt-nutrition-organismes', r'photosynth|chloroph|racine|s[èe]ve|mati[èe]re organique'), ('svt-ressources-ecosystemes', r'biodiversit|[ée]cosyst|ressource|pollution|esp[èe]ce')]
# titres (et chapitres) corrigés à la main après lecture des sujets
TITRES = {
    'h-2022-metropole-redaction': (None, ['hist-totalitarismes']),
    'h-2026-amerique-du-nord-redaction': (None, ['hist-construction-europeenne']),
    'h-2023-amerique-du-nord-redaction': (None, ['geo-espaces-productifs']),
    'h-2022-centres-etrangers-documents': (None, ['hist-societe-1950-1980']),
    'h-2025-polynesie-documents': (None, ['hist-totalitarismes']),
    'h-2023-polynesie-documents': (None, ['hist-guerre-froide']),
    'h-2025-asie-documents': (None, ['hist-premiere-guerre']),
    's-2026-centres-etrangers': ('Le homard face au réchauffement climatique',),
    's-2026-metropole': ('Les inondations de Cassis',),
    's-2026-polynesie': ('Les naissances gémellaires', ['svt-reproduction-humaine', 'svt-genetique']),
    's-2025-asie-juin-volcans-source-energie': ('Les volcans, source d’énergie',),
    's-2025-metropole-juin-impact-des-doryphores': ('L’impact des doryphores',),
    's-2024-amerique-du-nord-juin-evolution-oiseaux-elephants': ('L’évolution des oiseaux-éléphants', ['svt-evolution']),
    's-2024-polynesie': ('Le puceron',),
    's-2024-emirats-arabes-unis-juin-paludisme-et-ecosystemes': ('Paludisme et écosystèmes',),
    's-2023-amerique-du-nord-juin-besoins-cellules-chlorophyll': ('Les besoins des cellules chlorophylliennes',),
    's-2023-amerique-du-sud': ('La phénylcétonurie', ['svt-genetique']),
    's-2023-asie-juin-chili-region-sismique': ('Le Chili, région sismique',),
    's-2023-metropole-juin-reproduction-algue-rouge': ('La reproduction d’une algue rouge',),
    's-2023-metropole-septembre-phenylcetonurie': ('La phénylcétonurie', ['svt-genetique']),
    's-2023-nouvelle-caledonie-juin-surpeche-et-comportement-r': ('Surpêche et comportement responsable',),
    's-2023-polynesie-juin-importance-de-l-alimentation': ('L’importance de l’alimentation', ['svt-digestion-effort']),
    's-2023-polynesie-septembre-risques-naturels-cyclones': ('Les cyclones, un risque naturel',),
    's-2023-emirats-arabes-unis-juin-phenomenes-el-nino': ('Le phénomène El Niño', ['svt-meteo-climat', 'svt-ressources-ecosystemes']),
    's-2022-amerique-du-nord-juin-risque-de-tsunami': ('Le risque de tsunami',),
    's-2022-amerique-du-sud-juin-evolution-population-de-pins': ('L’évolution d’une population de pins', ['svt-evolution', 'svt-ressources-ecosystemes']),
    's-2022-asie-juin-espece-invasive-coccinelle': ('La coccinelle, une espèce invasive',),
    's-2022-metropole-juin-sexe-des-tortues-marines': ('Le sexe des tortues marines', ['svt-meteo-climat', 'svt-reproduction-vivant']),
    's-2022-metropole-septembre-prevention-ist-chlamydia': ('Prévenir les IST : la chlamydia', ['svt-immunite', 'svt-reproduction-humaine']),
    's-2022-polynesie-septembre-biodiversite-scolyte': ('Biodiversité : le scolyte', ['svt-ressources-ecosystemes', 'svt-meteo-climat']),
    's-2022-emirats-arabes-unis-juin-impact-climat-gobemouche': ('Le gobemouche et le climat',),
    's-2021-amerique-du-nord-juin-pma': ('La procréation médicalement assistée', ['svt-reproduction-humaine']),
    's-2021-asie-juin-sel-sol-senegalais': ('Le sel dans les sols sénégalais',),
    's-2021-metropole-juin-pigments-chlorophylliens': ('Les pigments chlorophylliens',),
    's-2021-metropole-septembre-tremblement-de-terre': ('Un tremblement de terre',),
    's-2020-polynesie-septembre-espece-invasive-biodiversite': ('Espèce invasive et biodiversité',),
    's-2019-amerique-du-nord-juin-antibiotiques': ('Les antibiotiques',),
    's-2019-antilles-juin-teneur-o2-milieu': ('La teneur en dioxygène du milieu',),
    's-2019-asie-juin-contraception': ('L’implant contraceptif', ['svt-reproduction-humaine']),
    's-2019-metropole-juin-besoins-cellules-vegetales': ('Les besoins des cellules végétales', ['svt-nutrition-organismes']),
    's-2019-metropole-septembre-intolerance-au-lactose': ('L’intolérance au lactose',),
    's-2019-polynesie-septembre-reproduction-sexuee-asexuee': ('Tiques et maladie de Lyme', ['svt-immunite', 'svt-ressources-ecosystemes']),
    's-2019-emirats-arabes-unis-juin-biocarburants': ('Les biocarburants',),
    's-2018-amerique-du-nord-juin-activite-cerebrale': ('L’activité cérébrale',),
    's-2018-metropole-juin-tetanos': ('Le tétanos',),
    's-2018-metropole-septembre-effort-musculaire': ('L’effort musculaire',),
    's-2018-polynesie-juin-vent': ('Le vent',),
    's-2018-polynesie-septembre-chikungunya': ('Le chikungunya',),
    's-2018-pondichery-juin-matieres-organiques-vegetaux': ('Les matières organiques des végétaux',),
    's-2018-sujet-zero-juin-besoins-nutritifs-vegetaux': ('Les besoins nutritifs des végétaux',),
    's-2017-amerique-du-nord-juin-syndrome-de-klinefelter': ('Le syndrome de Klinefelter', ['svt-genetique']),
    's-2017-amerique-du-sud-juin-production-utilisation-energi': ('Production et utilisation de l’énergie', ['svt-ressources-ecosystemes']),
    's-2017-asie-juin-pollution-du-sol': ('La pollution du sol',),
    's-2017-liban-juin-activite-cerebrale': ('L’activité cérébrale', ['svt-systeme-nerveux']),
    's-2017-metropole-juin-exploitation-ressources-naturelles': ('L’exploitation des ressources naturelles',),
    's-2017-pondichery-juin-ressources-naturelles-action-humai': ('Ressources naturelles et action humaine',),
    't-2027-sujet-de-reference': ('Sujet de référence pour le DNB 2027',),
    't-2026-asie': ('Le vélo hydrofoil à assistance électrique',),
    't-2025-polynesie': ('La machine à recycler les bouteilles',),
    't-2024-asie': ('Domespace, la maison qui tourne',),
    't-2024-metropole': ('La vigie contre les feux de forêt',),
    't-2023-polynesie': ('La trottinette électrique',),
    't-2023-polynesie-septembre': ('Le boîtier de surveillance du défibrillateur',),
    't-2022-asie': ('Modification d’un overboard',),
    't-2022-centres-etrangers': ('Le tapis de course',),
    't-2022-metropole': ('Le robot collecteur de déchets en mer',),
    't-2022-metropole-septembre': ('La toiture du court central de Roland-Garros',),
    't-2021-metropole-septembre': ('La ventilation autonome d’une véranda',),
    't-2020-metropole-septembre': ('Le mur végétal',),
    't-2019-polynesie-septembre': ('Le drone agricole',),
    't-2018-metropole': ('L’échographe',),
    't-2018-metropole-septembre': ('Le pilote automatique d’un voilier',),
    't-2018-pondichery': ('Le bioanalyseur d’ADN',),
    't-2017-metropole-septembre': ('Le captage d’eau en Afrique occidentale',),
    'c-2026-amerique-du-nord': ('Formule 1',),
    'c-2026-centres-etrangers': ('La grêle',),
    'c-2026-metropole': ('Les flotteurs profileurs, robots des océans',),
}

def dominants(regles, t, defaut, n=2):
    """chapitres dont le vocabulaire revient le plus souvent dans l'énoncé"""
    c = sorted(((len(re.findall(r, t, re.I)), -i, k) for i, (k, r) in enumerate(regles)), reverse=True)
    return [k for x, _, k in c if x >= max(2, c[0][0] * .3)][:n] or [defaut]

TECH = [('tech-programmation', r'programme|algorithme|algorigramme|organigramme|variable|si .* alors'), ('tech-chaines-information-energie', r'cha[îi]ne d.(information|[ée]nergie|puissance)|capteur|acqu[ée]rir|alimenter|convertir'), ('tech-reseaux-donnees', r'r[ée]seau|adresse ip|routeur|wi-?fi|commutateur|bluetooth|serveur'), ('tech-objets-systemes', r'besoin|fonction|cahier des charges|contrainte|diagramme|exigence'), ('tech-materiaux-energies', r'mat[ée]riau|recycl|[ée]nergie|batterie|cycle de vie|impact'), ('tech-projet-modelisation', r'mod[ée]lis|prototype|simulation|maquette|volumique')]
ANCIENS_TECHNO = {  # sujets officiels mis en ligne par l'académie de Bordeaux
    'bx_18genscmeag1.pdf': (2018, 'Métropole', '2018/07/18genscmeag1.pdf'), 
    'bx_dnb2018-sujet-brevet-pondichery-sciences-techno.pdf': (2018, 'Pondichéry', '2018/07/dnb2018-sujet-brevet-pondichery-sciences-techno.pdf'), 'bx_18GENSCMEAG3.pdf': (2018, 'Métropole septembre', '2018/09/18GENSCMEAG3.pdf'),
    'bx_12453-technologie-sept-2020.pdf': (2020, 'Métropole septembre', '2020/10/12453-technologie-sept-2020.pdf'), 'bx_Session-de-remplacement-septembre-2021.pdf': (2021, 'Métropole septembre', '2022/04/Session-de-remplacement-septembre-2021.pdf'),
    'bx_dnb-sujet-de-reference-technologie-serie-generale-n01-129676.pdf': (2027, 'Sujet de référence', '2026/09/dnb-sujet-de-reference-technologie-serie-generale-n01-129676.pdf')}

ENTETE = re.compile(r'^(PHYSIQUE|TECHNOLOGIE\b|SCIENCES DE LA VIE|Physique-|Technologie\b(?!s)|Sciences de la vie|Deuxi[èe]me partie|Premi[èe]re partie|2e partie|1re partie)', re.M)
def parties(d):
    """pages de chaque discipline dans un sujet de sciences"""
    cour = None; P = {}
    for i, p in enumerate(d):
        t = p.get_text(); lg = [l.strip() for l in t.split('\n') if l.strip() and not re.search(r'RIEN ECRIRE|PARTIE BARR|^2\dGEN|Page \d', l)]
        if re.search(r'assurez-vous|freemaths\.fr.*Brevet', t, re.S) and i < 3 and 'uestion 1' not in t: continue
        haut = '\n'.join(lg[:9])
        for nom, r in (('techno', r'technologie\b'), ('svt', r'(sciences de la vie|SVT\b)'), ('physique', r'physique\W+chimie')):
            if re.search(r'^\W*((premi|deuxi|1|2)[èeér]*(me)? partie\W*)?' + r, haut, re.I | re.M): cour = nom; break
        if cour and len(re.sub(r'\s', '', t)) > 60 or cour and p.get_images(): P.setdefault(cour, []).append(i)
    return P

def titre_sciences(d, pages):
    t = [l.strip() for l in d[pages[0]].get_text().split('\n') if l.strip()]
    for l in t[1:9]:
        if 12 < len(l) < 85 and not re.search(r'RIEN ECRIRE|dur[ée]e|points|appel[ée]|compos|candidat|calculatrice|toute r[ée]ponse|m[êe]me si|page|physique|technologie|sciences de|partie|justifi|essais|d[ée]marche|2\dGEN|:$|,$', l, re.I) and not re.search(r'\b(le|la|les|de|des|du|un|une|et|à|en|sur|par|pour|que|qui)$', l): return l.strip(' .')
    return ''

def _sciences(base, quoi):
    for o in sujets(base, 'sciences'):
        P = parties(o['d'])
        if quoi in P: yield o, P[quoi]
        elif not P: print('sciences ?', o['f'])

def pages_image(f, pages, dest): return '\n\n'.join(IMG.ajoute(f, '%s-%d.webp' % (dest, i + 1), i) for i in pages)

def svt(base):
    src = base + '/src'; vus = []
    for f in sorted(glob.glob(src + '/svt2/DNB-SVT/*/Sujet.md')):
        d = os.path.dirname(f); pdf = glob.glob(d + '/*.pdf')
        titre, an, th, corps = entete(open(f, encoding='utf8').read())
        if not pdf or re.search(SANS_SVT, d): continue
        import pymupdf
        doc = pymupdf.open(pdf[0]); P = parties(doc); pages = manuel(PAGES_SVT, d) or P.get('svt') or [i for i in range(len(doc)) if not re.search('assurez-vous', doc[i].get_text())]
        t = re.sub(r'(?i)\b(metropole|asie|amerique du nord|amerique du sud|polynesie|nouvelle caledonie|emirats arabes unis|antilles|liban|pondichery|centres etrangers|sujet zero( \d)?|secours)\b', '', titre); t = re.sub(r'(?i)\b(juin|septembre|juillet)\b', '', t).strip()
        lieu = re.match(r'(?i)(metropole( secours)?|asie|amerique du nord|amerique du sud|polynesie|nouvelle caledonie|emirats arabes unis|antilles|liban|pondichery|centres etrangers|sujet zero( \d)?)', titre)
        noms = {'metropole': 'Métropole', 'metropole secours': 'Métropole (secours)', 'amerique du nord': 'Amérique du Nord', 'amerique du sud': 'Amérique du Sud', 'polynesie': 'Polynésie', 'nouvelle caledonie': 'Nouvelle-Calédonie', 'emirats arabes unis': 'Émirats arabes unis', 'pondichery': 'Pondichéry', 'sujet zero': 'Sujet zéro'}
        l = lieu.group(1).lower() if lieu else 'dnb'; l = noms.get(l, l.capitalize()).replace('zero', 'zéro')
        m = 'septembre' if re.search('septembre', titre, re.I) else 'juin' if 'zéro' not in l else ''
        i = 's-%d-%s' % (an, slug(titre)[:50])
        vus.append((an, slug(l), m))
        fiche(id=i, s='svt', y=an, m=m, c=l, t=t.capitalize(), g=th, ch=dominants(SVTR, corps, 'svt-ressources-ecosystemes'), k='zero' if 'zéro' in l else 'officiel', n=2, a=0,
              e=pages_image(pdf[0], pages, 'img/svt/' + i[2:]), r='', o='svt')
    eq = {'centres-etrangers': 'emirats-arabes-unis', 'antilles-guyane': 'antilles'}
    for o, pages in _sciences(base, 'svt'):
        if any(a == o['y'] and l in (o['c'], eq.get(o['c'])) and m != 'septembre' for a, l, m in vus): continue
        t = ''.join(o['d'][i].get_text() for i in pages)
        fiche(id='s-%d-%s' % (o['y'], o['c']), s='svt', y=o['y'], m='', c=CENTRES[o['c']], t=titre_sciences(o['d'], pages) or 'Exercice de SVT', g=[], ch=dominants(SVTR, t, 'svt-ressources-ecosystemes'), k='officiel', n=2, a=0,
              e=pages_image(o['f'], pages, 'img/svt/%d-%s' % (o['y'], o['c'])), r='', o='dnb', u=o['url'])

PAGES_SVT = {'2019_-_asie_-_juin': [3, 4, 5], '2019_-_polynesie_-_septembre': [1, 2], '2022_-_nouvelle_caledonie': [6, 7, 8, 9, 10, 11]}
PAGES_TECHNO = {'2019_-_polynesie_-_septembre': [3, 4, 5, 6]}
SANS_SVT = r'(?i)sujet_zero_[13]|physique_chimie_technologie'
def manuel(t, d): return next((v for k, v in t.items() if os.path.basename(d).lower().startswith(k)), None)


def techno(base):
    import pymupdf
    for n, (an, c, u) in ANCIENS_TECHNO.items():
        f = base + '/pdf/' + n; d = pymupdf.open(f); pages = parties(d).get('techno')
        if not pages or '12453' in n: pages = [i for i in range(len(d)) if not re.search('assurez-vous', d[i].get_text())]
        if an == 2027: pages = pages[1:]
        t = ''.join(d[i].get_text() for i in pages)
        fiche(id='t-%d-%s' % (an, slug(c)), s='techno', y=an, m='', c=c, t=titre_sciences(d, pages) or 'Exercice de technologie', g=[], ch=dominants(TECH, t, 'tech-objets-systemes', 3), k='zero' if an == 2027 else 'officiel', n=2, a=0,
              e=pages_image(f, pages, 'img/techno/%d-%s' % (an, slug(c))), r='', o='dnb', u='https://ent2d.ac-bordeaux.fr/disciplines/sti-college/wp-content/uploads/sites/63/' + u)
    deja = {(f['y'], f['c']) for f in FICHES}
    noms = {'metropole_-_juin': 'Métropole', 'metropole_-_septembre': 'Métropole septembre', 'metropole_secours': 'Métropole (secours)', 'pondichery': 'Pondichéry', 'polynesie_-_juin': 'Polynésie', 'polynesie_-_septembre': 'Polynésie septembre', 'asie': 'Asie', 'nouvelle_caledonie': 'Nouvelle-Calédonie', 'emirats': 'Centres étrangers'}
    for f in sorted(glob.glob(base + '/src/svt2/DNB-SVT/*/*.pdf')):   # les sujets de sciences complets contiennent aussi la technologie
        dos = os.path.basename(os.path.dirname(f)).lower()
        if re.search('sujet_zero', dos): continue
        an = int(dos[:4]); c = next((v for k, v in noms.items() if dos[7:].startswith(k)), None)
        d = pymupdf.open(f); pages = manuel(PAGES_TECHNO, dos) or parties(d).get('techno')
        if not pages or not c or (an, c) in deja or an >= 2022 and c in ('Métropole (secours)', 'Asie', 'Centres étrangers', 'Nouvelle-Calédonie'): continue
        t = ''.join(d[i].get_text() for i in pages); deja.add((an, c))
        fiche(id='t-%d-%s' % (an, slug(c)), s='techno', y=an, m='', c=c, t=titre_sciences(d, pages) or 'Exercice de technologie', g=[], ch=dominants(TECH, t, 'tech-objets-systemes', 3), k='officiel', n=2, a=0,
              e=pages_image(f, pages, 'img/techno/%d-%s' % (an, slug(c))), r='', o='svt')
    for o, pages in _sciences(base, 'techno'):
        if (o['y'], CENTRES[o['c']]) in deja: continue
        t = ''.join(o['d'][i].get_text() for i in pages)
        fiche(id='t-%d-%s' % (o['y'], o['c']), s='techno', y=o['y'], m='', c=CENTRES[o['c']], t=titre_sciences(o['d'], pages) or 'Exercice de technologie', g=[], ch=dominants(TECH, t, 'tech-objets-systemes', 3), k='officiel', n=2, a=0,
              e=pages_image(o['f'], pages, 'img/techno/%d-%s' % (o['y'], o['c'])), r='', o='dnb', u=o['url'])

def physique_recente(base):
    for o, pages in _sciences(base, 'physique'):
        if o['y'] < 2026: continue   # les sessions précédentes viennent de la banque transcrite et corrigée
        t = ''.join(o['d'][i].get_text() for i in pages)
        R = [('pc-ions-ph', r'\bpH\b|\bions?\b'), ('pc-mouvement-vitesse', r'vitesse|mouvement|trajectoire'), ('pc-forces-gravitation', r'\bforce|poids|gravit'), ('pc-puissance-energie-electrique', r'puissance|kWh|\bwatt'), ('pc-circuits-electriques', r'circuit|tension|intensit'), ('pc-energie', r'[ée]nergie'), ('pc-etats-matiere', r'masse volumique|solub|[ée]tat'), ('pc-atomes-molecules', r'mol[ée]cule|atome'), ('pc-transformations-chimiques', r'r[ée]actif|combustion|transformation chimique'), ('pc-signaux', r'\bson\b|ultrason|lumi[èe]re|signal')]
        fiche(id='c-%d-%s' % (o['y'], o['c']), s='physique', y=o['y'], m='', c=CENTRES[o['c']], t=titre_sciences(o['d'], pages) or 'Exercice de physique-chimie', g=[], ch=dominants(R, t, 'pc-energie', 3), k='officiel', n=2, a=0,
              e=pages_image(o['f'], pages, 'img/physique/%d-%s' % (o['y'], o['c'])), r='', o='dnb', u=o['url'])

# ---------------------------------------------------------------- écriture
def ecrit():
    IMG.produit()
    js = lambda x: json.dumps(x, ensure_ascii=False, separators=(',', ':'))
    index, contenu = [], {}
    assert len({f['id'] for f in FICHES}) == len(FICHES), 'identifiants en double'
    for f in FICHES:
        alt = '%s, %s %s' % (f['t'], f['c'], f['y'] or '')
        e, r = IMG.remplace(f.pop('e'), 'Énoncé : ' + alt), IMG.remplace(f.pop('r'), 'Corrigé : ' + alt)
        if not e.strip(): print('vide', f['id']); continue
        f['r'] = 1 if r.strip() else 0
        f['g'] = [x for x in f['g'] if x]
        for k in ('m', 'a', 'st', 'u'):
            if not f.get(k): f.pop(k, None)
        contenu.setdefault(f['s'], {})[f['id']] = [e, r]
        index.append(f)
    ex = os.path.join(SORTIE, 'index.js'); anciens = []
    if os.path.exists(ex) and len(sys.argv) > 2:   # import partiel : on garde les autres matières
        anciens = json.loads(open(ex, encoding='utf8').read().split('=', 1)[1].rstrip(' ;\n'))
        faits = set(contenu); anciens = [a for a in anciens if a['s'] not in faits]
    index = anciens + index
    index.sort(key=lambda f: (f['s'], -f['y'], f['c'], f['id']))
    open(ex, 'w', encoding='utf8').write('/* Généré par tools/import_annales.py */\nOB.annales=[\n' .replace('OB.annales=[\n', 'OB.annales=') + '[\n' + ',\n'.join(js(f) for f in index) + '\n];\n')
    for s, c in contenu.items():
        open(os.path.join(SORTIE, s + '.js'), 'w', encoding='utf8').write('/* Généré par tools/import_annales.py */\nOB.annalesTexte(%s,{\n%s\n});\n' % (js(s), ',\n'.join(js(k) + ':' + js(v) for k, v in c.items())))
    import collections
    print('fiches :', dict(collections.Counter(f['s'] for f in index)), '| avec corrigé :', sum(f['r'] for f in index), '/', len(index))

def principal():
    base = os.path.abspath(sys.argv[1]); quoi = sys.argv[2:] or ['maths', 'physique', 'svt', 'techno', 'francais', 'hgemc', 'langues']
    with ProcessPoolExecutor() as ex:
        for f, t in ex.map(partie, [(base, q) for q in quoi]): FICHES.extend(f); IMG.taches.update(t)
    ecrit()

def partie(a):
    base, q = a
    FICHES.clear(); IMG.taches.clear()
    if q == 'maths': maths(base + '/src'); approfondissement(base + '/src')
    elif q == 'physique': physique(base + '/src'); physique_recente(base)
    else: globals()[q](base)
    return list(FICHES), dict(IMG.taches)

if __name__ == '__main__': principal()
