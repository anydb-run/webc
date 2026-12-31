# @webc.site/3d

Outil CLI regroupant un compresseur WGSL, un chargeur Rspack et des benchmarks de validation WebGPU destinés aux assets 3D de WebC. Aucune dépendance au runtime ; aucun décodage requis côté navigateur.

La prévisualisation des composants et la construction du site partagent la même logique de compression des shaders. Le point d'entrée de la prévisualisation est généré en mémoire, sans écrire de script temporaire. Le script utilise le compresseur via l'export par défaut `import pack from '@webc.site/3d'`.

## Installation et compression automatique

Installation en tant que dépendance de développement facultative :

```sh
bun i -D @webc.site/3d
```

Une fois `@webc.site/3d` installé dans le projet, `@webc.site/rsbuild` utilise automatiquement `@webc.site/3d/loader.js` lors du build de production pour compresser tous les fichiers `*.wgsl.js` ; les sites n'ayant pas installé ce package ne sont aucunement affectés.

## Ligne de commande

- `webc-3d mesh <dossier d'actifs...>` : vérifie les index générés, les limites de segments et la compatibilité avec Safari, sans ouvrir de navigateur
- `webc-3d pack <shader.wgsl.js> [-o <out>]` : compresse le shader et affiche les volumes raw / gzip / Brotli ainsi que le taux de compression
- `webc-3d check <shader.wgsl.js...>` : utiliser `--browser chrome|webkit|safari|both|all` pour sélectionner le navigateur (par défaut `chrome`, `both` correspond à `chrome` sans interface et `webkit` hors écran), compiler simultanément les versions développée et compressée, et quitter avec un statut non nul en cas d'erreurs ou d'avertissements
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]` : lire le fichier `bench.js` dans le répertoire d'actifs et mesurer le volume du shader, le temps d'initialisation, ainsi que les durées CPU et WebGPU
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]` : exporte des captures d'écran à chaque étape selon `bench.js` ; si `--diff` est spécifié, affiche les statistiques d'erreur pixel
- `webc-3d preview <assetDir> [-p 3200]` : lance un service de prévisualisation en temps réel avec bascule de fond clair/sombre et affichage du taux de rafraîchissement
- `webc-3d audit <target>` : vérifie un répertoire de build ou une URL ; utilise par défaut `chrome` en mode sans interface ; `--browser webkit` lance WebKit hors écran sur macOS, `--browser both` lance les deux moteurs en mode sans interface ; `--paths` spécifie les pages, `--viewports` spécifie les viewports, `--wait` spécifie le délai d'attente en millisecondes après le chargement ; la page d'accueil avec titre en relief vérifie le contraste des glyphes après le tracé des contours (le mode URL ne capture pas les erreurs de chargement initial)
- `webc-3d verify ui/Captcha3d -o /tmp/captcha-check` permet de valider directement le composant, sans construction du site ni audit des pages. Pour visualiser l'animation seule, exécutez `webc-3d preview ui/Captcha3d` ; cliquez sur le visuel pour la rejouer. Le `bench.js` du composant permet de spécifier la hauteur via `cssHeight` et de générer des octets d'exemple avec `fixture()` dans Bun ; la fonction `poseMake(data)` du navigateur reçoit cet exemple.
- `webc-3d verify <répertoire de build> <répertoires d'assets…> -o <répertoire de sortie>` : vérifie avant livraison les maillages, shaders, tests de référence, images clés et pages réelles ; réutilise dans le même cycle un navigateur sans interface ou une fenêtre de tests automatisés Safari unique, libérée en cas de terminaison, d'erreur ou de signal d'interruption ; utilise par défaut les deux moteurs sans interface `both` (`chrome` + `webkit` hors écran) ; ne lance une fenêtre Safari réelle que si `--browser safari` ou `all` est explicitement spécifié ; prend en charge `WEBC_SAFARI_DRIVER=mcp` pour invoquer le pilote MCP système et `WEBC_SAFARI_DRIVER=tp` pour valider séparément la version en avant-première technique ; renvoie un code de retour non nul en cas d'échec
- Le code source du pilote `webkit` hors écran se trouve dans `native/webkit/` ; au premier lancement, la compilation est effectuée automatiquement avec `zig cc` (repli sur `/usr/bin/clang`) et mise en cache dans `.cache/webkit-runner`
- Si l'automatisation Safari n'est pas autorisée, l'outil tente uniquement une autorisation non interactive ; en l'absence de permissions ou en cas de demande de mot de passe, une erreur est renvoyée directement

## Contraintes des shaders

- Utiliser uniquement des identifiants en anglais, des constantes flottantes en décimal et des commentaires de ligne ; les commentaires par bloc font échouer la compression
- Conserver les noms d'entrée (`vertex`, `fragment`, `flatVertex`, `flatFragment`, `compute`), les noms de propriétés et les composantes de vecteurs
- Après toute modification des règles de compression, utiliser `webc-3d check` et `webc-3d shot --diff` pour vérifier l'équivalence de compilation et d'affichage
