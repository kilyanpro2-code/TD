/*
 * CampusConnect — en-tête commun (socle TD1-49).
 * Affiche la navigation et l'état de la session : « Se connecter » ou l'email + « Se déconnecter ».
 * La session reste ouverte tant que l'étudiant ne clique pas sur « Se déconnecter » (critère de US02).
 */
(function (CC) {
  'use strict';

  function lien(href, texte, pageCourante) {
    var a = document.createElement('a');
    a.href = href;
    a.textContent = texte;
    if (href === pageCourante) { a.setAttribute('aria-current', 'page'); }
    return a;
  }

  CC.afficherEntete = function () {
    var entete = document.getElementById('entete');
    if (!entete) { return; }
    var page = window.location.pathname.split('/').pop() || 'index.html';

    var barre = document.createElement('div');
    barre.className = 'barre';

    var logo = lien('index.html', 'CampusConnect', page);
    logo.className = 'logo';

    var nav = document.createElement('nav');
    nav.setAttribute('aria-label', 'Navigation principale');
    nav.append(lien('evenements.html', 'Événements', page), lien('mes-evenements.html', 'Mes événements', page));

    var compte = document.createElement('div');
    compte.className = 'compte';
    var session = CC.session();
    if (session) {
      var qui = document.createElement('span');
      qui.className = 'qui';
      qui.id = 'utilisateur-connecte';
      qui.textContent = session.email;
      var bouton = document.createElement('button');
      bouton.type = 'button';
      bouton.id = 'deconnexion';
      bouton.className = 'bouton-lien';
      bouton.textContent = 'Se déconnecter';
      bouton.addEventListener('click', function () {
        CC.fermerSession();
        window.location.href = 'index.html';
      });
      compte.append(qui, bouton);
    } else {
      compte.append(lien('connexion.html', 'Se connecter', page), lien('creer-compte.html', 'Créer un compte', page));
    }

    barre.append(logo, nav, compte);
    entete.replaceChildren(barre);
  };

  document.addEventListener('DOMContentLoaded', CC.afficherEntete);
})(window.CC);
