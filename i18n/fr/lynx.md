# Guide de débogage multi-plateforme Lynx et de construction desktop

Ce dépôt adopte le PAPI Lynx Direct Element sans React et une architecture à double thread (MTS / BTS), permettant au même fichier `ui/<Comp>/_.js` de générer simultanément la sortie Web et `main.lynx.bundle`.

## 1. Principe de fonctionnement biface Web / Lynx

- Mappage des primitives de rendu (cf. [pkg/lynx/](../../pkg/lynx/)) :
  - `$div` / `$b` / `$span` / `$a` -> `__CreateView`
  - `$img` -> `__CreateImage` ; `$scroll` -> `__CreateScrollView`
  - `$txt(el, str)` maintient dans une `WeakMap` les nœuds internes `__CreateText` + `__CreateRawText` et fusionne les microtâches `__FlushElementTree`
  - `$on(el, evt, fn)` multiplexe `__AddEvent` via une `WeakMap`, évitant qu'un même événement n'écrase les callbacks historiques
- Limites de style (`_.styl`) :
  - Privilégier les sélecteurs de classe de base (`.Root`, `.Root > .Child`, `.Root.Active`)
  - Ne pas regrouper dans la même sélection par virgule les classes d'état/activation Lynx (ex. `.Pop.A`, `.Open`, `.Hide`) et les pseudo-classes propres au Web (`:hover`, `:focus-within`), afin d'éviter que le compilateur de templates Lynx ne supprime l'intégralité de la règle
  - Les interactions et la mise en page fondamentales ne reposent sur aucun sélecteur par nom de balise ni sur des caractéristiques propres au Web telles que `:has()`, `::backdrop`, `::-webkit-scrollbar`

## 2. Débogage et rechargement à chaud (hot reload)

- Lancer le débogage Web + Lynx sur un seul composant :

```sh
bun dev Copy --lynx
```

- Le terminal affiche les adresses du bundle en local et sur le LAN, permettant au Lynx Explorer sur appareil réel de scanner le QR code ou de saisir l'adresse pour l'aperçu :
  - `http://127.0.0.1:3001/main.lynx.bundle`
  - `http://<LAN_IP>:3001/main.lynx.bundle`
- Canal de rechargement automatique `/_webc_reload` :
  - [lynxReload.js](../../pkg/rsbuild/src/lynxReload.js) fournit l'endpoint SSE `/_webc_reload` sur le serveur de développement Lynx
  - Après une recompilation incrémentale sans erreur, il diffuse `data: reload` ; [main.js](../../desktop/lynxtron/main.js) s'abonne automatiquement et actualise la page lorsque `WEBC_LYNX_URL` est défini

## 3. Système de tests en quatre couches et de régression headless

- Niveau 1 (runtime headless PAPI Lynx pour tous les composants) : [lynx.components.test.js](../../test/lynx.components.test.js) mappe `@webc.site/lynx` dans un environnement où `document`/`window`/`localStorage` sont désactivés, couvrant le montage, la diffusion d'événements, le changement de langue inter-thread MTS/BTS et le nettoyage au démontage de chaque composant multi-plateformes.
- Niveau 2 (bundle Lynx complet et contrôle des sélecteurs) : [lynx.components.test.js](../../test/lynx.components.test.js) construit `main.lynx.bundle` pour l'ensemble des composants et vérifie les avertissements de compilation, en interdisant que les sélecteurs d'état fonctionnels `.A`, `.Open`, `.Hide`, `.Out`, `.Done` soient supprimés par le compilateur de templates.
- Niveau 3 (rendu Lynxtron et capture d'écran sur bureau) : définir `WEBC_LYNX_URL` dans `desktop/lynxtron/` et lancer ; en combinant `WEBC_SHOT=<path>` et `WEBC_SHOT_MS`, une capture est prise automatiquement après le premier frame de rendu puis le processus se termine, facilitant la régression visuelle sur le moteur de bureau réel.
- Niveau 4 (Lynx Explorer sur appareil réel) : utiliser `bun dev <Comp> --lynx` et `bun run build -- --target all` pour vérifier sur l'appareil réel les gestes, le défilement natif et l'interaction avec le presse-papiers système.
