/*
 * CampusConnect — socle commun (TD1-49).
 *
 * Ce prototype n'a pas de serveur : les comptes, la session et les inscriptions
 * sont enregistrés dans le navigateur (localStorage). Toutes les pages chargent
 * ce fichier, qui expose ses fonctions dans l'objet global CC.
 */
window.CC = window.CC || {};

(function (CC) {
  'use strict';

  // Décision du Daily Scrum 2 (Sprint 2) : un événement est complet à 50 inscrits.
  CC.CAPACITE_PAR_DEFAUT = 50;

  CC.CLES = {
    utilisateurs: 'cc.utilisateurs',
    session: 'cc.session',
    inscriptions: 'cc.inscriptions'
  };

  /* ---------- Stockage ---------- */

  CC.lire = function (cle, valeurParDefaut) {
    try {
      var brut = window.localStorage.getItem(cle);
      return brut === null ? valeurParDefaut : JSON.parse(brut);
    } catch (e) {
      return valeurParDefaut;
    }
  };

  CC.ecrire = function (cle, valeur) {
    try {
      window.localStorage.setItem(cle, JSON.stringify(valeur));
      return true;
    } catch (e) {
      return false;
    }
  };

  CC.reinitialiserDemo = function () {
    Object.keys(CC.CLES).forEach(function (nom) {
      try { window.localStorage.removeItem(CC.CLES[nom]); } catch (e) { /* stockage indisponible */ }
    });
  };

  /* ---------- Utilisateurs et session ---------- */

  CC.normaliserEmail = function (email) {
    return String(email || '').trim().toLowerCase();
  };

  CC.utilisateurs = function () {
    return CC.lire(CC.CLES.utilisateurs, []);
  };

  CC.trouverUtilisateur = function (email) {
    var cible = CC.normaliserEmail(email);
    return CC.utilisateurs().find(function (u) { return u.email === cible; }) || null;
  };

  // Le mot de passe n'est jamais stocké en clair : on garde un sel aléatoire et une empreinte SHA-256.
  // (Dans une vraie application, le hachage se ferait côté serveur avec bcrypt ou Argon2.)
  CC.genererSel = function () {
    var octets = new Uint8Array(16);
    window.crypto.getRandomValues(octets);
    return Array.from(octets, function (b) { return b.toString(16).padStart(2, '0'); }).join('');
  };

  CC.hacher = async function (motDePasse, sel) {
    var donnees = new TextEncoder().encode(sel + ':' + motDePasse);
    var empreinte = await window.crypto.subtle.digest('SHA-256', donnees);
    return Array.from(new Uint8Array(empreinte), function (b) { return b.toString(16).padStart(2, '0'); }).join('');
  };

  CC.session = function () {
    return CC.lire(CC.CLES.session, null);
  };

  CC.ouvrirSession = function (email) {
    return CC.ecrire(CC.CLES.session, { email: CC.normaliserEmail(email), depuis: new Date().toISOString() });
  };

  CC.fermerSession = function () {
    try { window.localStorage.removeItem(CC.CLES.session); } catch (e) { /* stockage indisponible */ }
  };

  /* ---------- Événements ---------- */

  // Calcule la date réelle de chaque événement de démonstration (voir data.js).
  CC.evenements = function () {
    var aujourdhui = new Date();
    aujourdhui.setHours(0, 0, 0, 0);
    return (CC.EVENEMENTS_DEMO || []).map(function (e) {
      var heure = e.heure.split(':').map(Number);
      var date = new Date(aujourdhui);
      date.setDate(date.getDate() + e.dansJours);
      date.setHours(heure[0], heure[1], 0, 0);
      return Object.assign({}, e, { date: date, capacite: CC.CAPACITE_PAR_DEFAUT });
    });
  };

  CC.evenement = function (id) {
    return CC.evenements().find(function (e) { return e.id === id; }) || null;
  };

  /* ---------- Affichage ---------- */

  CC.formaterDate = function (date) {
    var jour = date.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    var heure = date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    return jour.charAt(0).toUpperCase() + jour.slice(1) + ' à ' + heure;
  };

  // Les textes sont toujours insérés avec textContent (jamais innerHTML) : pas d'injection de HTML.
  CC.afficherMessage = function (element, texte, type) {
    if (!element) { return; }
    element.textContent = texte;
    element.className = 'message message-' + type;
    element.hidden = false;
  };

  CC.parametre = function (nom) {
    return new URLSearchParams(window.location.search).get(nom);
  };
})(window.CC);
