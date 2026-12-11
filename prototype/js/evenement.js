/*
 * US07 — S'inscrire à un événement (TD1-31) : page de l'événement.
 *
 * Critères d'acceptation :
 *  1. L'étudiant peut s'inscrire en un clic depuis la page de l'événement.
 *  2. L'inscription est refusée si l'événement est complet.
 *  3. L'événement apparaît dans la liste « Mes événements » de l'étudiant (voir mes-evenements.js).
 */
(function (CC) {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    var detail = document.getElementById('detail');
    if (!detail) { return; }
    var message = document.getElementById('message');
    var invite = document.getElementById('invite-connexion');
    var e = CC.evenement(CC.parametre('id'));

    if (!e) {
      detail.hidden = true;
      CC.afficherMessage(message, CC.MESSAGES_INSCRIPTION.INTROUVABLE, 'erreur');
      return;
    }

    document.title = e.titre + ' — CampusConnect';
    document.getElementById('categorie').textContent = e.categorie;
    document.getElementById('titre').textContent = e.titre;
    document.getElementById('date').textContent = CC.formaterDate(e.date);
    document.getElementById('lieu').textContent = e.lieu;
    document.getElementById('description').textContent = e.description;
    document.getElementById('lien-connexion').href =
      'connexion.html?retour=' + encodeURIComponent('evenement.html?id=' + e.id);

    var places = document.getElementById('places');
    var bouton = document.getElementById('bouton-inscription');

    function rafraichir() {
      var restantes = CC.placesRestantes(e);
      places.textContent = restantes > 0
        ? restantes + ' place(s) restante(s) sur ' + e.capacite
        : 'Complet : ' + e.capacite + ' inscrits sur ' + e.capacite + ' places';
      places.classList.toggle('complet', restantes === 0);

      var session = CC.session();
      var dejaInscrit = session && CC.estInscrit(e.id, session.email);
      bouton.textContent = dejaInscrit ? 'Inscrit(e) ✓' : 'S\'inscrire';
      bouton.disabled = Boolean(dejaInscrit);
    }

    bouton.addEventListener('click', function () {
      var resultat = CC.inscrire(e.id);
      if (resultat.ok) {
        CC.afficherMessage(message, CC.MESSAGES_INSCRIPTION.OK, 'succes');
      } else {
        CC.afficherMessage(message, CC.MESSAGES_INSCRIPTION[resultat.code],
          resultat.code === 'NON_CONNECTE' ? 'info' : 'erreur');
      }
      invite.hidden = resultat.code !== 'NON_CONNECTE';
      rafraichir();
    });

    rafraichir();
  });
})(window.CC);
