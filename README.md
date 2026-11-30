# Atelier 3 — Intégration continue pas à pas

Projet Angular autonome + workflow GitHub Actions qui exécute lint, tests unitaires headless et build production sur chaque push vers `main` et chaque Pull Request vers `main`. Le squelette cible Angular 21.2, compatible avec Node.js 22.12+ et TypeScript 5.9.

## Première installation

Node 22 LTS requis. Dans VS Code Terminal :

```bash
npm install
```

Cette première installation génère `package-lock.json` : le commiter avec `git add package-lock.json && git commit -m "build: ajoute le lockfile npm"`. Ensuite, la commande attendue dans la CI est `npm ci`.

## Démarrer et vérifier localement

```bash
npm start
npm run lint
npm test
npm run build
```

Si Chrome ne se trouve pas sur le PATH, installer Google Chrome/Chromium ou définir un binaire Chrome disponible pour Karma.

## Livrables GitHub

- `.github/workflows/ci.yml` (fourni).
- Trois PR volontairement en échec puis corrigées (instructions dans `docs/simulations-erreurs.md`).
- Badge CI dans ce README : après création du dépôt, remplacer `OWNER/REPO` par votre propriétaire et nom de dépôt.
- Capture d'une PR bloquée par une vérification CI rouge.

[![CI](https://github.com/ynssmq/Atelier_3_Integration_Continue/actions/workflows/ci.yml/badge.svg)](https://github.com/ynssmq/Atelier_3_Integration_Continue/actions)

## Protection de main

Dans Settings → Rules/Branches, rendre obligatoire le status check `build-and-test` avant le merge. Si la CI est rouge, GitHub bloque la fusion tant que la vérification obligatoire n'est pas redevenue verte.
