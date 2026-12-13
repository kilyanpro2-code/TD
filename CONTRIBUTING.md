# Contribuer à CampusConnect

Jira reste la référence du Sprint Backlog. GitHub sert au code et aux revues. Ces règles ont été fixées au Sprint 3.

## 1. Une branche par User Story

- Jamais de push direct sur `main`.
- Partir de `main` à jour :

```
git switch main
git pull origin main
git switch -c feature/TD1-<numéro>-<description-courte>
```

- Exemples : `feature/TD1-25-creer-compte`, `feature/TD1-31-inscription-evenement`, `docs/TD1-50-readme-uml`.
- Une branche qui dépend d'une autre (par exemple une US qui utilise le socle) part de cette branche ; la Pull Request vise alors cette branche, puis GitHub la rebascule sur `main` après le merge.

## 2. Des commits petits, avec la clé Jira

Format : `TD1-<numéro>: <verbe> <objet>`

```
git add prototype/creer-compte.html prototype/js/creer-compte.js
git commit -m "TD1-25: ajoute le formulaire de création de compte"
git push -u origin feature/TD1-25-creer-compte
```

`git commit` enregistre la modification dans le dépôt local ; `git push` l'envoie sur GitHub.

## 3. Une Pull Request relue avant chaque merge

- Titre : `TD1-<numéro> <résumé>`.
- Description (modèle du TD5) : ticket Jira, objectif, changements, tests effectués, critères d'acceptation vérifiés.
- **Reviewer : l'autre membre de l'équipe.** Au moins un commentaire précis ; l'auteur répond et corrige si besoin.
- Merge seulement après approbation et recette OK (`python tests/recette.py …`).
- Ajouter le lien de la PR dans le ticket Jira (ou vérifier qu'il remonte dans le panneau « Développement »).

## 4. Une PR fusionnée ne suffit pas

Une User Story passe à **Terminé** dans Jira seulement si la [Definition of Done](https://efrei-team-hp2s33a6.atlassian.net/wiki/spaces/CC/pages/20938919) est respectée : critères d'acceptation vérifiés, revue faite, merge dans `main`, documentation à jour. Un critère non satisfait garde la Story ouverte, même si le code est fusionné.

## 5. Jamais de secret dans le dépôt

Pas de mot de passe, jeton, clé d'API ou donnée personnelle réelle dans le code, les commits ou les captures.

## Suivi complémentaire : GitHub Projects

Colonnes **To Do / In Progress / In Review / Done**, une carte par Pull Request. On ne recopie pas les User Stories : elles restent dans Jira.
