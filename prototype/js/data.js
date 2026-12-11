/*
 * CampusConnect — événements de démonstration (socle TD1-49).
 *
 * La création d'événements par un organisateur (US11a / US11b) n'est pas encore faite :
 * on utilise donc des événements de démonstration, comme décidé au Sprint Planning du Sprint 2.
 *
 * - dansJours : date relative à aujourd'hui (négatif = événement passé), pour que la démo reste valable.
 * - inscritsFictifs : nombre d'inscrits déjà présents, pour simuler un événement presque plein ou complet.
 * - La capacité est de 50 places pour tous les événements (décision du Daily Scrum 2 du Sprint 2) :
 *   la capacité réglable par l'organisateur sera apportée par US11b (TD1-41).
 */
window.CC = window.CC || {};

CC.EVENEMENTS_DEMO = [
  {
    id: 'afterwork-rentree',
    titre: 'Afterwork de rentrée du BDE',
    categorie: 'Soirée',
    lieu: 'Foyer étudiant',
    dansJours: -5, // passé : ne doit pas apparaître dans les événements à venir
    heure: '19:00',
    inscritsFictifs: 41,
    description: 'Soirée de rentrée organisée par le BDE au foyer étudiant.'
  },
  {
    id: 'conference-cybersecurite',
    titre: 'Conférence : les métiers de la cybersécurité',
    categorie: 'Conférence',
    lieu: 'Amphithéâtre A',
    dansJours: 2,
    heure: '18:30',
    inscritsFictifs: 35,
    description: 'Trois anciens élèves présentent leur métier : pentester, analyste SOC et consultante GRC. Questions-réponses à la fin.'
  },
  {
    id: 'tournoi-esport',
    titre: 'Tournoi e-sport inter-promos',
    categorie: 'Loisirs',
    lieu: 'Salle E201',
    dansJours: 4,
    heure: '14:00',
    inscritsFictifs: 50, // complet : sert à démontrer le refus d'inscription
    description: 'Tournoi en équipes de cinq sur deux jeux de la sélection du club e-sport. Inscription individuelle, les équipes sont formées sur place.'
  },
  {
    id: 'atelier-cv-linkedin',
    titre: 'Atelier CV et LinkedIn',
    categorie: 'Carrière',
    lieu: 'Salle B105',
    dansJours: 6,
    heure: '12:30',
    inscritsFictifs: 12,
    description: 'Le service des relations entreprises relit votre CV et votre profil LinkedIn avant la recherche de stage.'
  },
  {
    id: 'ctf-debutants',
    titre: 'CTF débutants (Capture The Flag)',
    categorie: 'Atelier',
    lieu: 'Laboratoire cyber',
    dansJours: 9,
    heure: '10:00',
    inscritsFictifs: 18,
    description: 'Initiation au Capture The Flag en binôme : web, cryptographie et forensic. Aucun prérequis.'
  },
  {
    id: 'run-solidaire',
    titre: 'Run solidaire du campus',
    categorie: 'Sport',
    lieu: 'Parvis du campus',
    dansJours: 13,
    heure: '09:00',
    inscritsFictifs: 22,
    description: 'Course de 5 km ouverte à tous les niveaux, au profit d\'une association étudiante.'
  },
  {
    id: 'gala-semestre',
    titre: 'Gala de fin de semestre',
    categorie: 'Soirée',
    lieu: 'Hall principal',
    dansJours: 20,
    heure: '20:00',
    inscritsFictifs: 47,
    description: 'Soirée de fin de semestre organisée par le BDE. Plus que quelques places.'
  }
];
