# Trois erreurs volontaires demandées dans l'Atelier 3

Chaque cas doit être fait sur une branche distincte, poussé pour déclencher la CI, observé dans l'onglet Actions, puis corrigé sur la même branche. Ne laissez pas ces erreurs dans `main`.

## Cas A — Erreur de lint
```bash
git switch main && git pull
git switch -c ci/erreur-lint
```
Dans un composant TypeScript, ajouter par exemple `let unusedValue = 1;` sans l'utiliser. La règle `@typescript-eslint/no-unused-vars` doit faire échouer l'étape **Lint**. Corriger en supprimant la variable (ou en l'utilisant correctement), commit et push.

## Cas B — Test unitaire en échec
```bash
git switch main && git pull
git switch -c ci/erreur-test
```
Changer `title` dans `src/app/app.component.ts` sans modifier le test qui vérifie le comportement attendu. Le test de composant concerné doit échouer dès que son assertion correspond à l'ancienne valeur. Corriger la propriété et pousser.

## Cas C — Erreur de compilation TypeScript
```bash
git switch main && git pull
git switch -c ci/erreur-build
```
Ajouter temporairement `const patientName: string = 123;` dans un fichier `.ts`. Le compilateur TypeScript doit rejeter l'affectation numérique à une chaîne pendant l'étape de build (ou le lint si le lint détecte une autre règle en premier). Pour observer précisément le build, introduire une erreur de type que le lint ne signale pas, puis la corriger.

## Tableau d'observation à compléter pendant l'exécution

| Cas | Étape en échec | Message observé | Étapes suivantes |
|---|---|---|---|
| Lint | Lint | À relever dans GitHub Actions | Le job s'arrête à l'étape en échec ; les suivantes ne sont pas exécutées. |
| Test | Unit tests | À relever dans GitHub Actions | Le build ne démarre pas si le test échoue. |
| Build | Production build | À relever dans GitHub Actions | Le job échoue et la PR reste bloquée si ce check est obligatoire. |
