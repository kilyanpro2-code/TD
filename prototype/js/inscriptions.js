/*
 * US07 — S'inscrire à un événement (TD1-31) : règles d'inscription.
 *
 * Règles (sous-tâche TD1-47) :
 *  - il faut être connecté ;
 *  - un événement passé n'accepte plus d'inscription ;
 *  - on ne peut pas s'inscrire deux fois au même événement ;
 *  - l'inscription est refusée si l'événement est complet (50 inscrits, décision du Daily Scrum 2).
 */
(function (CC) {
  'use strict';

  CC.toutesInscriptions = function () {
    return CC.lire(CC.CLES.inscriptions, {});
  };

  CC.nombreInscrits = function (e) {
    var reels = (CC.toutesInscriptions()[e.id] || []).length;
    return (e.inscritsFictifs || 0) + reels;
  };

  CC.placesRestantes = function (e) {
    return Math.max(0, e.capacite - CC.nombreInscrits(e));
  };

  CC.estInscrit = function (idEvenement, email) {
    return (CC.toutesInscriptions()[idEvenement] || []).indexOf(CC.normaliserEmail(email)) !== -1;
  };

  // Renvoie { ok: true } ou { ok: false, code: ... } ; aucune inscription n'est créée en cas de refus.
  CC.inscrire = function (idEvenement) {
    var session = CC.session();
    if (!session) { return { ok: false, code: 'NON_CONNECTE' }; }
    var e = CC.evenement(idEvenement);
    if (!e) { return { ok: false, code: 'INTROUVABLE' }; }
    if (e.date <= new Date()) { return { ok: false, code: 'TERMINE' }; }
    if (CC.estInscrit(e.id, session.email)) { return { ok: false, code: 'DEJA_INSCRIT' }; }
    if (CC.nombreInscrits(e) >= e.capacite) { return { ok: false, code: 'COMPLET' }; }

    var inscriptions = CC.toutesInscriptions();
    inscriptions[e.id] = inscriptions[e.id] || [];
    inscriptions[e.id].push(CC.normaliserEmail(session.email));
    // La confirmation n'est donnée que si l'inscription est bien enregistrée (revue de Dahim sur la PR #4).
    if (!CC.ecrire(CC.CLES.inscriptions, inscriptions)) { return { ok: false, code: 'STOCKAGE' }; }
    return { ok: true };
  };

  CC.mesEvenements = function (email) {
    var inscriptions = CC.toutesInscriptions();
    var adresse = CC.normaliserEmail(email);
    return CC.evenements()
      .filter(function (e) { return (inscriptions[e.id] || []).indexOf(adresse) !== -1; })
      .sort(function (a, b) { return a.date - b.date; });
  };

  CC.MESSAGES_INSCRIPTION = {
    OK: 'Vous êtes inscrit(e) à cet événement. Il apparaît maintenant dans « Mes événements ».',
    NON_CONNECTE: 'Connectez-vous pour vous inscrire à cet événement.',
    INTROUVABLE: 'Cet événement n\'existe pas.',
    TERMINE: 'Cet événement est terminé : les inscriptions sont closes.',
    DEJA_INSCRIT: 'Vous êtes déjà inscrit(e) à cet événement.',
    COMPLET: 'Inscription refusée : l\'événement est complet (' + CC.CAPACITE_PAR_DEFAUT + ' places).',
    STOCKAGE: 'Votre inscription n\'a pas pu être enregistrée dans ce navigateur. Réessayez.'
  };
})(window.CC);
