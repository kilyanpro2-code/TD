"""
Recette automatique du prototype CampusConnect (Sprint 3).

Chaque test correspond à un critère d'acceptation Jira. Lancement :
    python tests/recette.py http://localhost:8765/            (serveur local)
    python tests/recette.py file:///chemin/vers/prototype/      (fichiers ouverts directement)
Option --captures DOSSIER : enregistre des captures d'écran des étapes clés.
"""
import sys
import re
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

BASE = sys.argv[1] if len(sys.argv) > 1 and not sys.argv[1].startswith('--') else 'http://localhost:8765/'
CAPTURES = None
if '--captures' in sys.argv:
    CAPTURES = Path(sys.argv[sys.argv.index('--captures') + 1])
    CAPTURES.mkdir(parents=True, exist_ok=True)

resultats = []


def ok(cle, critere):
    resultats.append((cle, critere, True, ''))
    print(f'  OK   {cle:6} {critere}')


def capture(page, nom):
    if CAPTURES:
        page.screenshot(path=str(CAPTURES / f'{nom}.png'))


def ouvrir(page, chemin):
    page.goto(BASE + chemin)
    page.wait_for_load_state('domcontentloaded')


def creer_compte(page, email, mdp, confirmation=None):
    ouvrir(page, 'creer-compte.html')
    page.fill('input[name=email]', email)
    page.fill('input[name=motdepasse]', mdp)
    page.fill('input[name=confirmation]', confirmation if confirmation is not None else mdp)
    page.click('button[type=submit]')
    page.wait_for_selector('#message:not([hidden])')
    return page.inner_text('#message')


def connecter(page, email, mdp):
    ouvrir(page, 'connexion.html')
    page.fill('input[name=email]', email)
    page.fill('input[name=motdepasse]', mdp)
    page.click('button[type=submit]')


with sync_playwright() as p:
    navigateur = p.chromium.launch(channel='chrome', headless=True)
    contexte = navigateur.new_context(viewport={'width': 1280, 'height': 720}, locale='fr-FR')
    page = contexte.new_page()
    erreurs_console = []
    page.on('console', lambda m: erreurs_console.append(m.text) if m.type == 'error' else None)
    page.on('pageerror', lambda e: erreurs_console.append(str(e)))

    print(f'Recette sur {BASE}')
    ouvrir(page, 'index.html')
    page.evaluate('localStorage.clear()')
    ouvrir(page, 'index.html')
    capture(page, '01-accueil')

    # ---------- US01 — Créer un compte (TD1-25) ----------
    msg = creer_compte(page, 'pas-un-email', 'Campus2026')
    assert 'adresse email valide' in msg, msg
    msg = creer_compte(page, 'kilyan@efrei.net', 'court1')
    assert '8 caractères' in msg, msg
    capture(page, '02-us01-mdp-refuse')
    msg = creer_compte(page, 'kilyan@efrei.net', 'Campus2026', 'Campus2027')
    assert 'ne correspondent pas' in msg, msg
    msg = creer_compte(page, 'kilyan@efrei.net', 'Campus2026')
    assert 'compte est créé' in msg, msg
    capture(page, '03-us01-compte-cree')
    ok('US01', "Création d'un compte avec email + mot de passe (règles : 8 car., 1 lettre, 1 chiffre)")
    stocke = page.evaluate("JSON.parse(localStorage.getItem('cc.utilisateurs'))")
    assert len(stocke) == 1 and 'Campus2026' not in str(stocke) and len(stocke[0]['empreinte']) == 64
    ok('US01', 'Mot de passe non stocké en clair (sel + empreinte SHA-256)')
    msg = creer_compte(page, 'KILYAN@efrei.net', 'Autre2026')
    assert 'existe déjà' in msg, msg
    capture(page, '04-us01-email-deja-utilise')
    ok('US01', "Message d'erreur si l'email est déjà utilisé (insensible à la casse)")
    print('  --   US01   Email de confirmation : NON RÉALISÉ (pas de serveur) -> critère non satisfait')

    # ---------- US02 — Se connecter (TD1-26) ----------
    connecter(page, 'kilyan@efrei.net', 'Mauvais2026')
    page.wait_for_selector('#message:not([hidden])')
    assert 'incorrect' in page.inner_text('#message')
    assert page.evaluate("localStorage.getItem('cc.session')") is None
    capture(page, '05-us02-identifiants-invalides')
    ok('US02', "Message d'erreur en cas d'identifiants invalides, pas de session ouverte")
    connecter(page, 'kilyan@efrei.net', 'Campus2026')
    page.wait_for_url(re.compile(r'evenements\.html'))
    expect(page.locator('#utilisateur-connecte')).to_have_text('kilyan@efrei.net')
    ok('US02', 'Connexion avec email + mot de passe, redirection vers les événements')
    page.reload()
    ouvrir(page, 'index.html')
    expect(page.locator('#utilisateur-connecte')).to_have_text('kilyan@efrei.net')
    ok('US02', 'Session conservée après rechargement et changement de page')

    # ---------- US04 — Consulter les événements à venir (TD1-28) ----------
    ouvrir(page, 'evenements.html')
    cartes = page.locator('#liste-evenements .carte')
    expect(cartes).to_have_count(6)
    ids = cartes.evaluate_all('cs => cs.map(c => c.dataset.id)')
    assert 'afterwork-rentree' not in ids, ids
    ok('US04', "Uniquement les événements à venir (l'afterwork passé est masqué)")
    for i in range(6):
        c = cartes.nth(i)
        for sel in ('.categorie', 'h2', '.date', '.lieu'):
            assert c.locator(sel).inner_text().strip(), (i, sel)
    ok('US04', 'Chaque carte affiche titre, date, lieu et catégorie')
    dates = page.evaluate("CC.evenementsAVenir().map(e => e.date.getTime())")
    assert dates == sorted(dates)
    assert ids == page.evaluate("CC.evenementsAVenir().map(e => e.id)")
    ok('US04', 'Liste triée par date croissante')
    capture(page, '06-us04-liste')
    ouvrir(page, 'evenements.html?demo=vide')
    expect(page.locator('#aucun-evenement')).to_be_visible()
    capture(page, '07-us04-liste-vide')
    ok('US04', 'Message quand aucun événement n\'est à venir (ajout de la revue TD1-46)')

    # ---------- US07 — S'inscrire à un événement (TD1-31) ----------
    ouvrir(page, 'evenements.html')
    page.click('.carte[data-id=conference-cybersecurite] h2 a')
    page.wait_for_url(re.compile(r'evenement\.html\?id=conference-cybersecurite'))
    expect(page.locator('#places')).to_have_text('15 place(s) restante(s) sur 50')
    capture(page, '08-us07-page-evenement')
    page.click('#bouton-inscription')
    expect(page.locator('#message')).to_contain_text('Vous êtes inscrit(e)')
    expect(page.locator('#places')).to_have_text('14 place(s) restante(s) sur 50')
    expect(page.locator('#bouton-inscription')).to_be_disabled()
    capture(page, '09-us07-inscription-ok')
    ok('US07', "Inscription en un clic depuis la page de l'événement")
    resultat = page.evaluate("CC.inscrire('conference-cybersecurite')")
    assert resultat == {'ok': False, 'code': 'DEJA_INSCRIT'}, resultat
    ok('US07', 'Double inscription refusée (règle TD1-47)')

    ouvrir(page, 'evenement.html?id=tournoi-esport')
    expect(page.locator('#places')).to_contain_text('Complet')
    avant = page.evaluate("JSON.parse(localStorage.getItem('cc.inscriptions'))")
    page.click('#bouton-inscription')
    expect(page.locator('#message')).to_have_text("Inscription refusée : l'événement est complet (50 places).")
    apres = page.evaluate("JSON.parse(localStorage.getItem('cc.inscriptions'))")
    assert avant == apres and 'tournoi-esport' not in apres
    capture(page, '10-us07-complet-refuse')
    ok('US07', "Inscription refusée si l'événement est complet (50/50), aucune inscription créée")

    ouvrir(page, 'mes-evenements.html')
    expect(page.locator('#mes-evenements .carte')).to_have_count(1)
    expect(page.locator('#mes-evenements .carte h2')).to_have_text('Conférence : les métiers de la cybersécurité')
    capture(page, '11-us07-mes-evenements')
    ok('US07', "L'événement apparaît dans « Mes événements »")

    # Déconnexion puis tentative d'inscription sans être connecté
    page.click('#deconnexion')
    page.wait_for_url(re.compile(r'index\.html'))
    assert page.evaluate("localStorage.getItem('cc.session')") is None
    ok('US02', 'Déconnexion explicite : la session est fermée')
    ouvrir(page, 'evenement.html?id=atelier-cv-linkedin')
    page.click('#bouton-inscription')
    expect(page.locator('#message')).to_have_text('Connectez-vous pour vous inscrire à cet événement.')
    expect(page.locator('#invite-connexion')).to_be_visible()
    ok('US07', 'Non connecté : inscription refusée et lien vers la connexion')
    page.click('#lien-connexion')
    page.fill('input[name=email]', 'kilyan@efrei.net')
    page.fill('input[name=motdepasse]', 'Campus2026')
    page.click('button[type=submit]')
    page.wait_for_url(re.compile(r'evenement\.html\?id=atelier-cv-linkedin'))
    ok('US02', "Après connexion, retour sur la page de l'événement")

    # Sécurité : pas de redirection vers un site externe via ?retour=
    page.click('#deconnexion')
    ouvrir(page, 'connexion.html?retour=https%3A%2F%2Fexemple.com')
    page.fill('input[name=email]', 'kilyan@efrei.net')
    page.fill('input[name=motdepasse]', 'Campus2026')
    page.click('button[type=submit]')
    page.wait_for_url(re.compile(r'evenements\.html'))
    ok('SECU', 'Paramètre retour externe ignoré (pas de redirection ouverte)')

    assert not erreurs_console, erreurs_console
    ok('JS', 'Aucune erreur dans la console')
    navigateur.close()

print(f'\n{len(resultats)} vérifications réussies.')
