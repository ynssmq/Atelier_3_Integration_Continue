# Réponses de synthèse — Atelier 3

**1. Différence entre `npm install` et `npm ci` ? Pourquoi `npm ci` en CI ?**  
`npm install` résout les dépendances selon `package.json` et peut mettre à jour le lockfile. `npm ci` installe exactement l'arbre décrit par `package-lock.json`, échoue si le lockfile et `package.json` ne sont pas synchronisés et repart d'un dossier `node_modules` propre. En CI, cela rend l'installation reproductible et évite les changements non contrôlés.

**2. Que se passe-t-il si une PR a une CI rouge ?**  
Si `build-and-test` est configuré comme vérification obligatoire dans la règle de protection de `main`, GitHub empêche le merge tant que le check n'a pas réussi (sauf contournement par un administrateur disposant de droits spécifiques).

**3. Dans quel ordre placer lint, tests et build ?**  
Lint d'abord, tests unitaires ensuite, build de production à la fin. Les vérifications rapides et peu coûteuses détectent tôt les problèmes ; le build valide ensuite la compilation et l'optimisation de production.

**4. Pourquoi lancer la CI sur les PR et pas seulement sur main ?**  
La PR est le dernier point de contrôle avant l'intégration. La CI donne un feedback au développeur avant le merge et évite d'introduire dans `main` un changement qui casse le lint, les tests ou la compilation.

**5. Un pipeline vert sans aucun test protège-t-il le code ?**  
Non. Il indique seulement que les étapes réellement configurées ont réussi. Sans tests, les régressions fonctionnelles ne sont pas vérifiées automatiquement.

**6. Quelles étapes du cycle DevOps restent absentes ?**  
Ce pipeline couvre surtout Code/Build/Test. Il ne réalise pas encore la publication et le déploiement automatisés (Release/Deploy), l'exploitation (Operate), le monitoring/alerting (Monitor) ni le retour d'expérience/planification continue (Plan).
