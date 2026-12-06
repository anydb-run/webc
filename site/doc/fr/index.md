# WebC

Un moteur minimaliste de composants fonctionnels multiplateformes pour le Web et Lynx, compilant en plusieurs langages sans surcoût d'exécution, ainsi qu'un moteur de site statique HTML + îlots dynamiques.

## Conception centrale

- Aucun couplage avec un framework d'exécution : les composants n'exportent que des fonctions pures `(dom, ...args) => unmount` et synchronisent le DOM Web et le PAPI des éléments Lynx via des primitives `$` à granularité fine.
- Macro `$i18n` en phase de compilation : durant la construction, les textes multilingues sont directement compilés en emplacements numériques et en paquets linguistiques fragmentés à la demande, sans surcoût de fermetures.
- Chaîne de distribution sans dépendance : `webc dl` et `webc pub` génèrent le code source des composants utilisable sans installation npm, directement importable via une URL ESM dans le navigateur ou copié localement.
- Priorité au statique, îlots dynamiques (SSG + Islands) : la documentation principale, la navigation, le catalogue de composants et les formules MathML sont directement exportés en HTML sémantique complet lors de la construction ; la recherche, le changement de langue, la copie de code et les bac à sable de composants sont améliorés progressivement par des îlots légers.

> [!TIP]
> Exécutez `bun dev` dans le terminal pour prévisualiser ce site en temps réel sur `http://127.0.0.1:3000` ; les mises à jour à chaud des fichiers `.md`, `.pug` et `.nt` sont prises en charge.

## Démarrage rapide

```sh
bun dev
bun site --ext .html --preview
```
