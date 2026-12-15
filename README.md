# CampusConnect

CampusConnect est une application qui permet aux étudiants de **découvrir les événements de leur campus et de s'y inscrire en un clic**, et aux organisateurs de **publier et gérer leurs événements**.

Projet fil rouge du module « Conduire et documenter un projet en mode Agile » (EFREI, Bachelor 1, 2026-2027), mené en Scrum avec Jira, Confluence et GitHub.

**Équipe :** Kilyan Bordin (Product Owner) · Dahim Ouhadda (Scrum Master) · Ariles Makhlouf (développeur)

**Sprint Goal du Sprint 3 (11 au 18 décembre 2026) :** permettre à un étudiant, dans un prototype web démontrable, de créer son compte, de se connecter, de découvrir les événements à venir et de s'inscrire à un événement, avec un refus si l'événement est complet.

**Projet Jira :** [tableau du Sprint](https://efrei-team-hp2s33a6.atlassian.net/jira/software/projects/TD1/boards/35) · [Product Backlog](https://efrei-team-hp2s33a6.atlassian.net/jira/software/projects/TD1/boards/35/backlog)

## État réel du projet

| | |
|---|---|
| Phase | **Prototype** (Sprint 3 en cours) |
| Ce qui fonctionne | Créer un compte, se connecter / se déconnecter, consulter les événements à venir, s'inscrire à un événement (refus si complet ou déjà inscrit), « Mes événements » |
| Limites assumées | Pas de serveur : comptes, session et inscriptions sont enregistrés **dans le navigateur** (localStorage). Les événements sont des **données de démonstration**. Aucun email n'est envoyé. |
| Pas encore fait | Création d'événements par un organisateur (US11a/b), recherche et filtres (US05, US06), annulation (US08), notifications et confirmation par email (US09, US10), etc. : voir le Product Backlog Jira |

## Lancer le prototype

Aucune installation n'est nécessaire.

1. Cloner le dépôt : `git clone https://github.com/kilyanpro2-code/TD.git`
2. Ouvrir `prototype/index.html` dans un navigateur récent (Chrome, Edge ou Firefox).

Pour repartir de zéro pendant une démo : bouton **« Réinitialiser les données de démo »** sur la page d'accueil.

Comptes de démonstration : aucun, la démo commence par la création d'un compte (US01).

## Fonctionnalités

| User Story | Jira | Priorité | État |
|---|---|---|---|
| US01 Créer un compte | [TD1-25](https://efrei-team-hp2s33a6.atlassian.net/browse/TD1-25) | Must | Prototype : critères 1 et 2 ✅ ; email de confirmation ❌ (pas de serveur) |
| US02 Se connecter | [TD1-26](https://efrei-team-hp2s33a6.atlassian.net/browse/TD1-26) | Must | Prototype ✅ (Dahim, PR #6) |
| US04 Consulter les événements à venir | [TD1-28](https://efrei-team-hp2s33a6.atlassian.net/browse/TD1-28) | Must | Prototype ✅ (Dahim, PR #7) |
| US07 S'inscrire à un événement | [TD1-31](https://efrei-team-hp2s33a6.atlassian.net/browse/TD1-31) | Must | Prototype ✅ (capacité fixe de 50 places) |
| US11a / US11b Créer et publier un événement | [TD1-40](https://efrei-team-hp2s33a6.atlassian.net/browse/TD1-40) / [TD1-41](https://efrei-team-hp2s33a6.atlassian.net/browse/TD1-41) | Must / Should | Product Backlog |
| US05, US08, US10, US12 | Jira | Should | Product Backlog |
| US03, US06, US09 | Jira | Could | Product Backlog |
| US13, US14 | Jira | Won't | Hors périmètre de cette version |

## Structure du dépôt

```
prototype/            application (HTML, CSS, JavaScript sans framework)
  index.html          accueil + outils de démo
  creer-compte.html   US01
  connexion.html      US02
  evenements.html     US04
  evenement.html      US07 (page de l'événement)
  mes-evenements.html US07 (« Mes événements »)
  css/style.css
  js/                 un fichier par User Story + le socle commun (store.js, data.js, layout.js)
docs/uml/             sources PlantUML des 3 diagrammes
tests/recette.py      recette automatique des critères d'acceptation
SPRINT_NOTES.md       notes de planification du Sprint 2 (TD3)
CONTRIBUTING.md       règles de branche, de commit et de Pull Request
```

## Tests

La recette vérifie automatiquement les critères d'acceptation de US01, US02, US04 et US07 (19 vérifications) dans un vrai navigateur.

```
pip install playwright
python tests/recette.py file:///CHEMIN/ABSOLU/VERS/TD/prototype/
```

Le script utilise Google Chrome installé sur la machine (`channel="chrome"`).

## Diagrammes UML

Sources modifiables dans [`docs/uml`](docs/uml) (PlantUML). Rendu par le serveur PlantUML officiel :

**Cas d'utilisation** — en vert, ce qui est réalisé dans le prototype

![Diagramme de cas d'utilisation](https://www.plantuml.com/plantuml/svg/TLJDRjim3BxhAOZqa1POWpfDrg0eYcPfSjhMOK5xwaMr55UeJ1dwwLOC0tRTVG-mQvx3Rx8d6MKdQZ9uXpW4wUyZFvBcbVFS-b1goBax3bvfvRXN1baVPhoiWfiPH9bx-FFZ5mZ52ylBKeAG4G2Ylm-P8pnBw-4SLWRpw4IkbQ_N3coz9jFLQqamZWwqXCeQR_nBHNm1bfLLwE5qmBHSUV06h2eUFIMrig5YxabXnQa0g7Z-n0kvz2_44iCS2ortNd2FN9Wl2WjOSUrs8qAkUD1-OT1_vAHaQXNNE_7W92cJy8q1lACqXJK1nSneO-5WCLbC5xCOCLP8k_5crwVJoPHzPupddXoz-gSFr2lqFQ0cpRVk6rjmZCsImTwZwDVhvtgDifIR5syOIrgWjzV-NbFFjhRUZBefBGI4t9ILb_TuUBiyoOuQcjlPIGO7rzbYEX_lWfOqivPDsXOmJ81X5u1oEseL9T8qj9rgtJtMlsdIg2n4db7Y6NNnV9RvexJn1oR0IcblOmN_aZPKupT0pxU9S5z1Nw7BBIq4K7vIlmDl5Pqbu5bN9NVrsggLsYYgDCybQH7ALGRL0_aswBiky1GnQ88wWz3MKSMrR1DFKk99nw2aXoeyQ1LbxvSTHMTfS5cs2_vWH5jiXz8ipIuR_cTc7EXxYxiXI6jRSDlaBCqh6yMjdSFnSRCroHecQvIiSRBEaZLXJQS7WykcQUTmSQ4mrq78oyiO6cz2j1Sn9hzwYO92x2ObsbYaV6kz-aQCRa5147WmtfkIXBvUc7HGEix9uVQO70tWFQddWLREDIUB_dti-nRqoHeHwBx5RrsROi0eNPkKNT63JYFx2m00)

**Classes** (modèle métier cible)

![Diagramme de classes](https://www.plantuml.com/plantuml/svg/PLLBRjim4Dth50Dt4Jk90xjfW21jWoZ-008SEv2SReekQ6ci4g58WQHIf1-WX-WTMf_3D-b9EfGSLR8tmcW-RtwFv8snJDiY4n0BPWmQxmX6BCiBCr9IOcpXxyzVa72MQfPb20c-E48tKydsZq38jXlBKKFCLm9x1313oBMooZxd5550b6ikBPo3iIf-90IAJWX-kt42amO8HR8ddZABXOQkK34JaLMQfTWxyymZbpcZ0ghSlhMQhmgBGQnanByY31ekvZDBr1SkKrWpOR1XIN3D2c6dIjevervypPdO1uTl7i0jYnzJhGgPZ9HG6bvDBwV-TEGiIYUeTzhX-Do_zBqVdiTMncf6qwem7YmNt5JDEBm-OCQuW2k8g7IPbYg3UmhCSeqqABnJTeptRifjXrWZpfnkJD1BdY5fJmXdjohKtNQQKyWEaNeatIebaCbT-1ZZ6i1PdnHFN5DLBnDRqFffVLKZCKghqGHKfaPBtYEg9LMQ8tmSd9qTVwf00sbYpJLsNUB94qhCAD2XLvRSSbNbPr8M0dL3tULjjxecvvwXgU5CMMxz-r90NVf2fqoszq1g5NFcO9kpFIbdgskehkNKvIcHqz9NS2nE8Nvfj9Mq3CwB5VdemsRtHbbNMXN3a_P-owHjLOBr6FOCL4sR2VsopZt6rCjfB6fdoLdCImotovJExtku69JjeB7-1vIyeaEJB59bAutLRdRZtqLNSn2CpdP8yKGOFBIJOQIoNA1j8TS3QYnzDoBNPbExrp4bieKjUtP2ari4YhB86lnqYAF5V3e99_FHX7xyvMGMJ4AdziEG9AUSBO8e22EIeaKGJfmgkb-4onhm85KD78HtfRy_dp_CIAA8vatmxdk_Nn-dGqkJhLwBkfrX1yYXu-ZTQR3e2bJbXd3jrUUqxTqU7gxNTCwBqh-6SG77kuYBmNw8nkrlnMqhej-_Rj2fwUyiXxlmf2AchPIrAWErRfsUceYEVa0tCIJR3LtK5heanDmuM7f4ndIpFKCKQrh1wnwy_H-wtO3URbB1wFaf0SIHQexl2XwYuN05tULus7ypxD4Q4t0LUJSaqTld_GC0)

**Séquence : s'inscrire à un événement** (avec les cas `alt`)

![Diagramme de séquence](https://www.plantuml.com/plantuml/svg/TLLDSnCv4BthLtHb3xOBEuu9MuGzR64cawfGmKbvd3rHHIcQjgD48mtwy2vGL77bp1uvSCIxFs5lp3_XbsnhPaB644wMtVsar-yzoO-TvzQ7Ge73bm6rm97KJbXPUcaqwq72YpAun6YDmiFNTtz3BldAyg90o15SjMbWy1kuNWEr2DKd21ggpRhQQ2nGU-YVPtiFXx0ud8ps9mFQU84A20gssd0bQH_8kNQW44fhlF6lIZeWG5PQIV3zNSQ3DpeK5sYPkvQwv4G2t2NFpPzIhs39bSDE9SSb3yeV6UrddCXEhUIgYspdXJSCu8n4a4AMNFidN5olh0awJumo5duvEZYQ7YNVDHcResqR9eVxquCfDPp89Pv8ZLlLHm-c-qyEs5l6kF3qmqxrtWVIKFiTu0vILjvk2pjdV5NhgdeTyPxhFgwnMUzU-a8DQkZvyJPsNdrUANIGzpeM4hRppUrUkGOyPpdt_88xX9tC6t5T7nn0yxLSSO_14b8PmHLLBHKRMCPO2gFVwMmoN2WP7NJ1mfT_8Rkr_yj_Z1geRKvTDx_sPPxUJ35WyrZEgAmYG77ompbYEDmU7T37Ihk9Too3KRjlJfciDkX8MELhLAihw1uw3oNH5KrkgmsvCw-HDN6Bo-2WFpkTlKXEPxCqMQG3weYSgIMb3fgdpJo-7gqDTPU6ngnNdJ7X7l577HshZ_ehNXga86xnYMpoQdD5jwATuquwX-dJwOlZMPRCZnS_qlaZ7btzuwF1MtlrSH3lco2bkiAH1z-8TEGaAi8KfQBk_gzxttGTtCaeENrsTfBUGURuDb9DBnaHlVpfMJTiSg9VAYxemz7DfCV4bKRB2yfjmw091MgBA-cyHKkRTb-aBPgT0d0Xi2IdSPiisRAKjk2-pbPxj2LgP0oj2XdJHV9TaRt3v_h2n5VcTiHQtQyVFzG3w9mnRJo2MHElT4Yt0I3L82Xfb81QY27m88B6BMvD80KzTSHlbq1JAowbftG5Yf68unFLizDi0MDUod6yxTwDtyZyxRWLeXuWQaHptT-RG6AHRcaEOtYmzoXcTQaaFT3z6y5D-2ucWxfr0kUQ7j9BO-LhpED842TYZsb5_mBiVm00)

## Outils et liens

| Outil | Rôle | Lien |
|---|---|---|
| Jira | Product Backlog, Sprints, tableau de suivi (référence) | [Tableau](https://efrei-team-hp2s33a6.atlassian.net/jira/software/projects/TD1/boards/35) · [Backlog](https://efrei-team-hp2s33a6.atlassian.net/jira/software/projects/TD1/boards/35/backlog) |
| Confluence | Documentation fonctionnelle, technique et utilisateur | [Espace CampusConnect](https://efrei-team-hp2s33a6.atlassian.net/wiki/spaces/CC/overview) |
| GitHub | Code, historique, branches, Pull Requests, revues | ce dépôt |
| GitHub Projects | Suivi technique complémentaire (To Do / In Progress / In Review / Done) | onglet Projects du dépôt |

Pages Confluence principales :
[01 Présentation](https://efrei-team-hp2s33a6.atlassian.net/wiki/spaces/CC/pages/21102610) ·
[02 Documentation fonctionnelle](https://efrei-team-hp2s33a6.atlassian.net/wiki/spaces/CC/pages/21004290) ·
[Spécification US07](https://efrei-team-hp2s33a6.atlassian.net/wiki/spaces/CC/pages/21200920) ·
[03 Documentation technique](https://efrei-team-hp2s33a6.atlassian.net/wiki/spaces/CC/pages/21266442) ·
[04 Gestion Agile](https://efrei-team-hp2s33a6.atlassian.net/wiki/spaces/CC/pages/21200898) ·
[Definition of Done](https://efrei-team-hp2s33a6.atlassian.net/wiki/spaces/CC/pages/20938919) ·
[05 Guide utilisateur](https://efrei-team-hp2s33a6.atlassian.net/wiki/spaces/CC/pages/21004312)

## Contribuer

Une branche par User Story, la clé Jira partout, une Pull Request relue par l'autre membre avant tout merge : voir [CONTRIBUTING.md](CONTRIBUTING.md).

## Utilisation de l'IA

Une partie du code, de la documentation et des diagrammes a été produite avec un assistant IA, puis relue, testée et corrigée par l'équipe. Le détail de ce qui a été retenu ou rejeté est sur la page Confluence [Analyse critique avec l'IA](https://efrei-team-hp2s33a6.atlassian.net/wiki/spaces/CC/pages/21266464).
