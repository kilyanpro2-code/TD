(function (CC) {
  'use strict';

  CC.evenementsAVenir = function () {
    var maintenant = Date.now();
    return CC.evenements()
      .filter(function (evenement) { return evenement.date.getTime() >= maintenant; })
      .sort(function (a, b) { return a.date - b.date; });
  };

  function texte(tag, classe, valeur) {
    var element = document.createElement(tag);
    if (classe) { element.className = classe; }
    element.textContent = valeur;
    return element;
  }

  function creerCarte(evenement) {
    var carte = document.createElement('article');
    carte.className = 'carte';
    carte.dataset.id = evenement.id;
    var titre = document.createElement('h2');
    var lien = texte('a', '', evenement.titre);
    lien.href = 'evenement.html?id=' + encodeURIComponent(evenement.id);
    titre.append(lien);
    carte.append(
      texte('span', 'categorie', evenement.categorie),
      titre,
      texte('p', 'date', CC.formaterDate(evenement.date)),
      texte('p', 'lieu', evenement.lieu)
    );
    return carte;
  }

  var liste = document.getElementById('liste-evenements');
  var evenements = CC.parametre('demo') === 'vide' ? [] : CC.evenementsAVenir();
  liste.replaceChildren.apply(liste, evenements.map(creerCarte));
  document.getElementById('aucun-evenement').hidden = evenements.length > 0;
})(window.CC);
