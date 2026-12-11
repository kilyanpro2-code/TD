/*
 * US07 — S'inscrire à un événement (TD1-31) : liste « Mes événements » (critère 3).
 */
(function (CC) {
  'use strict';

  function creerCarte(e) {
    var carte = document.createElement('article');
    carte.className = 'carte';
    carte.dataset.id = e.id;

    var categorie = document.createElement('span');
    categorie.className = 'categorie';
    categorie.textContent = e.categorie;

    var titre = document.createElement('h2');
    var lien = document.createElement('a');
    lien.href = 'evenement.html?id=' + encodeURIComponent(e.id);
    lien.textContent = e.titre;
    titre.append(lien);

    var date = document.createElement('p');
    date.className = 'date';
    date.textContent = CC.formaterDate(e.date);

    var lieu = document.createElement('p');
    lieu.className = 'lieu';
    lieu.textContent = e.lieu;

    var badge = document.createElement('span');
    badge.className = 'badge';
    badge.textContent = e.date > new Date() ? 'Inscrit(e) ✓' : 'Événement terminé';

    carte.append(categorie, titre, date, lieu, badge);
    return carte;
  }

  document.addEventListener('DOMContentLoaded', function () {
    var liste = document.getElementById('mes-evenements');
    if (!liste) { return; }
    var message = document.getElementById('message');
    var session = CC.session();

    if (!session) {
      CC.afficherMessage(message, 'Connectez-vous pour voir vos inscriptions.', 'info');
      document.getElementById('invite-connexion').hidden = false;
      return;
    }

    var evenements = CC.mesEvenements(session.email);
    if (evenements.length === 0) {
      CC.afficherMessage(message, 'Vous n\'êtes inscrit(e) à aucun événement pour le moment.', 'info');
      return;
    }
    liste.replaceChildren.apply(liste, evenements.map(creerCarte));
  });
})(window.CC);
