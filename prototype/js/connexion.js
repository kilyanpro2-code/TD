(function (CC) {
  'use strict';

  function destination() {
    var retour = CC.parametre('retour');
    var detail = /^evenement.html?id=([a-z0-9-]+)$/.exec(retour || '');
    return detail && CC.evenement(detail[1]) ? retour : 'evenements.html';
  }

  var formulaire = document.getElementById('form-connexion');
  var message = document.getElementById('message');
  var bouton = formulaire.querySelector('button[type="submit"]');

  formulaire.addEventListener('submit', async function (event) {
    event.preventDefault();
    if (bouton.disabled) { return; }
    message.hidden = true;
    var email = CC.normaliserEmail(formulaire.elements.email.value);
    var motDePasse = formulaire.elements.motdepasse.value;
    var utilisateur = CC.trouverUtilisateur(email);
    bouton.disabled = true;
    try {
      if (!utilisateur || !motDePasse || await CC.hacher(motDePasse, utilisateur.sel) !== utilisateur.empreinte) {
        CC.afficherMessage(message, 'Adresse email ou mot de passe incorrect.', 'erreur');
        return;
      }
      if (!CC.ouvrirSession(utilisateur.email)) {
        CC.afficherMessage(message, 'Impossible de conserver la session dans ce navigateur.', 'erreur');
        return;
      }
      window.location.href = destination();
    } catch (e) {
      CC.afficherMessage(message, 'La connexion est momentanément indisponible.', 'erreur');
    } finally {
      bouton.disabled = false;
    }
  });
})(window.CC);
