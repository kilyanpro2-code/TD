/*
 * US01 — Créer un compte (TD1-25).
 *
 * Critères d'acceptation :
 *  1. L'étudiant peut s'inscrire avec son email et un mot de passe.            -> réalisé
 *  2. Un message d'erreur s'affiche si l'email est déjà utilisé.               -> réalisé
 *  3. Un email de confirmation est envoyé après l'inscription.                 -> non réalisé (pas de serveur)
 *
 * Règles du mot de passe, précisées pendant la revue des critères (TD1-44) :
 * au moins 8 caractères, dont au moins une lettre et un chiffre.
 */
(function (CC) {
  'use strict';

  var REGLE_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  var REGLE_MOT_DE_PASSE = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;

  // Renvoie le message d'erreur à afficher, ou null si la saisie est valide.
  CC.verifierNouveauCompte = function (email, motDePasse, confirmation) {
    if (!REGLE_EMAIL.test(email)) {
      return 'Saisissez une adresse email valide.';
    }
    if (!REGLE_MOT_DE_PASSE.test(motDePasse)) {
      return 'Le mot de passe doit contenir au moins 8 caractères, dont une lettre et un chiffre.';
    }
    if (motDePasse !== confirmation) {
      return 'Les deux mots de passe ne correspondent pas.';
    }
    if (CC.trouverUtilisateur(email)) {
      return 'Un compte existe déjà avec cet email.';
    }
    return null;
  };

  CC.creerCompte = async function (email, motDePasse, confirmation) {
    var adresse = CC.normaliserEmail(email);
    var erreur = CC.verifierNouveauCompte(adresse, motDePasse, confirmation);
    if (erreur) {
      return { ok: false, erreur: erreur };
    }
    var sel = CC.genererSel();
    var empreinte = await CC.hacher(motDePasse, sel);
    var utilisateurs = CC.utilisateurs();
    utilisateurs.push({ email: adresse, sel: sel, empreinte: empreinte, creeLe: new Date().toISOString() });
    CC.ecrire(CC.CLES.utilisateurs, utilisateurs);
    return { ok: true };
  };

  document.addEventListener('DOMContentLoaded', function () {
    var formulaire = document.getElementById('form-creer-compte');
    if (!formulaire) { return; }
    var message = document.getElementById('message');
    var suite = document.getElementById('suite');

    formulaire.addEventListener('submit', async function (evenement) {
      evenement.preventDefault();
      suite.hidden = true;
      var resultat = await CC.creerCompte(
        formulaire.email.value,
        formulaire.motdepasse.value,
        formulaire.confirmation.value
      );
      if (!resultat.ok) {
        CC.afficherMessage(message, resultat.erreur, 'erreur');
        return;
      }
      formulaire.reset();
      CC.afficherMessage(message, 'Votre compte est créé. Vous pouvez maintenant vous connecter.', 'succes');
      suite.hidden = false;
    });
  });
})(window.CC);
