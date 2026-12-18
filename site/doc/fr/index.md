# WebC

Composants Web fonctionnels ultra-minimaux, i18n en phase de compilation à zéro surcharge d'exécution et moteur de cluster de sites HTML statique + îlots dynamiques.

## Conception fondamentale

- Aucun couplage au framework d'exécution : les composants n'exportent que des fonctions pures `(dom, ...args) => unmount`, pilotant le DOM natif directement via des primitives fines `$`
- Macro `$i18n` à la compilation : en phase de build, les textes multilingues sont compilés en slots numériques et paquets de langue fragmentés à la demande, sans surcharge de fermetures dispersées
- Chaîne de distribution zéro dépendance : `webc dl` et `webc pub` génèrent du code source de composants utilisables sans installation npm, importables directement via URL ESM dans le navigateur ou en copie locale
- Statique par défaut, îlots dynamiques (SSG + Islands) : documents de base, navigation, catalogue de composants et formules MathML sont sortis en HTML sémantique complet au build, tandis que recherche, changement de langue, copie de code et sandbox de composants sont progressivement améliorés par des îlots légers

> [!TIP]
> Lancez `bun dev` dans le terminal pour prévisualiser le site en temps réel sur `http://127.0.0.1:3000`, avec mise à jour à chaud pour `.md`, `.pug`, `.nt`.

## Démarrage rapide

```sh
bun dev
bun site --ext .html --preview
```
