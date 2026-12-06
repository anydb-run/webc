# webc

Système de composants fonctionnels sans framework et chaîne d'outils de construction pour le Web et Lynx.

Chaque composant dispose d'un répertoire indépendant contenant le code source, les styles, les entrées multilingues et un point d'entrée de prévisualisation ; l'étape de construction permet de produire des artefacts ESM natifs sans dépendance npm, directement téléchargeables et modifiables, ou importables via `import` depuis une URL en ligne.

Basé sur [oxc-parser](https://www.npmjs.com/package/oxc-parser), réécrit à la compilation les appels `$i18n` en un accès aux paquets de langue par indice de position, de sorte que le changement de langue actualise les textes de l'interface sur place sans recharger la page.

En développement, chargement à la demande des entrées par composant avec prise en charge du rechargement à chaud ; les paquets publiés indépendamment chargent à la demande la langue correspondante par composant ; la construction du site complet fusionne par langue en fichiers à hash de contenu, avec option d'envoi vers un stockage objet ou d'écriture dans un répertoire local.

## Guide de développement

- [Processus de développement des composants](./dev.md) : architecture de réutilisation en quatre couches, création par trame, écriture de la logique et processus d'acceptation
- [Conventions de style et de conception en sans couture](./styl.md) : système de base `Lg`/`Bg`/`Btn`, prévention des conflits de noms de classes et spécifications du verre liquide
- [Guide d'écriture et de débogage des démonstrations](./demo.md) : aperçu sans backend, rechargement à chaud et liste de contrôle de validation dans le navigateur
- [Conventions de multilinguisme en phase de compilation et de documentation](./i18n.md) : format des entrées, macro `$i18n`, actualisation réactive des sources de données dynamiques et traduction
- [Guide de débogage multiplateforme Lynx](./lynx.md) : mappage des primitives dextrées, traitement de compatibilité CSS automatique, rechargement à chaud SSE et aperçu bureau/appareil physique

## Installation

Installer globalement l'outil en ligne de commande (nécessite d'installer d'abord [Bun](https://bun.sh/)) :

```sh
bun i -g @webc.site/cli
```

Lors du développement sur le code source de ce dépôt, après installation des dépendances, vous pouvez lancer rapidement via des scripts :

```sh
bun i
bun dev
bun test
```

## Utilisation

Créer un composant, lancer la prévisualisation du site de démonstration, construire en deux étapes un paquet de composant indépendant et le télécharger dans le projet consommateur :

```sh
# Créer un nouveau squelette de composant
webc new Alert

# Lancer l'aperçu du site de démonstration de tous les composants (accéder via navigateur à http://127.0.0.1:3000)
webc dev

# Lancer le débogage isolé d'un seul composant (accéder via navigateur à http://127.0.0.1:3000)
webc dev Copy

# Lancer le flux de compilation et débogage en temps réel Web + Lynx
webc dev Copy --lynx

# Ouvrir simultanément la fenêtre Lynxtron bureau et activer le rechargement à chaud
webc dev Copy --desktop

# Compiler et prévisualiser localement le site de démonstration statique autonome
webc site --preview

# Première étape : construire des composants lisibles, sans dépendance npm, téléchargeables dans dist/dl
webc dl

# Deuxième étape : construire depuis dist/dl des paquets à double couche pour référence par URL en ligne et publication npm dans dist/pub
webc pub

# Télécharger sans npm un composant et ses dépendances depuis un CDN ou un répertoire local vers src/ui (sans modifier package.json)
webc add Copy Toast -o src/ui

# Construire les ressources de production du site complet et les paquets de langue à hash de contenu
webc build --target all
```

Il est également possible d'importer directement dans le navigateur ou le code front-end les artefacts de la deuxième étape via une URL en ligne :

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## Aperçu et débogage Lynx

Après avoir exécuté `webc dev <nom_composant> --lynx`, le terminal lance simultanément le service de développement Web et le service bundle Lynx :

- `http://127.0.0.1:3000` est la page d'aperçu Web de ce composant, à ouvrir directement dans le navigateur pour comparer le style et les interactions.
- `http://127.0.0.1:3001/main.lynx.bundle` est l'artefact binaire dédié au moteur de rendu natif Lynx ; un navigateur classique télécharge le fichier directement, il doit être chargé et prévisualisé par le conteneur Lynx :
  - Lynxtron bureau (prise en charge du canal SSE `/_webc_reload` pour l'actualisation automatique, point d'entrée de l'hôte : [main.js](../../desktop/lynxtron/main.js)) :
    - Au premier usage, installez d'abord les dépendances de l'hôte bureau : `cd desktop/lynxtron && bun i @lynx-js/lynxtron`
    - Ensuite, exécutez simplement `webc dev Copy --desktop` (ou `bun dev Copy --desktop` depuis le dépôt) pour ouvrir automatiquement la fenêtre bureau
    - Si le service `--lynx` est déjà en cours, vous pouvez également le lancer manuellement et vous connecter : `WEBC_LYNX_URL=http://127.0.0.1:3001/main.lynx.bundle desktop/lynxtron/node_modules/.bin/lynxtron desktop/lynxtron`
  - Lynx Explorer sur téléphone ou émulateur : ouvrez l'adresse LAN affichée dans le terminal `http://<IP_LAN>:3001/main.lynx.bundle` (sur appareil physique, `127.0.0.1` est inutilisable), ou générez un QR code à partir de l'adresse LAN pour prévisualiser par scan.
- Lors de la compilation vers la cible `lynx`, la chaîne d'outils charge dynamiquement les adaptateurs selon la cible, déplie automatiquement l'abréviation `inset` en positionnement sur les quatre côtés et supprime les attributs non pris en charge par Lynx (`-webkit-*`, attributs de progression Web) ainsi que les sélecteurs `:focus-within` / `::-webkit-*`, garantissant une compilation sans avertissement. Voir [Guide de débogage multiplateforme Lynx](./lynx.md) pour les détails.

## Structure des paquets

- [@webc.site/cli](../../pkg/cli/) : outil en ligne de commande intégrant trame, débogage, traduction, compilation en deux étapes, téléchargement npm nul et packaging complet du site
- [@webc.site/compile](../../pkg/compile/) : compilateur d'arbres syntaxiques abstraits `$i18n`, analyseur de dépendances importées et validateur de compilation des paquets linguistiques `.nt`
- [@webc.site/i18n](../../pkg/i18n/) : gestion d'état multilingue, bus global inter-instances, diffusion inter-onglets et chargeur d'exécution bextré
- [@webc.site/rsbuild](../../pkg/rsbuild/) : plugin [Rsbuild](https://rsbuild.dev/) unifiant la configuration de compilation Web et [Lynx](https://lynxjs.org/), chargement dynamique d'adaptateurs par cible, processeur de compatibilité CSS Lynx et middleware du site de démonstration
- [@webc.site/web](../../pkg/web/) : primitives de nœuds navigateur basées sur `classList`, `<button>` natif, `AbortController` et écouteurs passifs, presse-papiers et barre de défilement virtuelle
- [@webc.site/lynx](../../pkg/lynx/) : primitives de nœuds alignées sur les deux plateformes basées sur l'API PAPI de Lynx Element (incluant le mappage des classes d'état bextré) et pont à double thread principal/arrière-plan

## Répertoire des composants

- `ui/<nom_module>/` : tous les modules de premier niveau, citables et téléchargeables indépendamment, sont organisés à plat dans [ui/](../../ui/) :
  - Outils JS purs (nommage camelCase, par ex. [key](../../ui/key/), [outTap](../../ui/outTap/), [route](../../ui/route/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [store](../../ui/store/)) : ne contiennent que `_.js` et `i18n/<langue>/README.md`, sans `_.styl` ni `demo/` ; mode d'installation et documentation consultables directement sur le site de démonstration
  - Styles de base (`Lg`, `Bg`, `Btn`) : `_.js` n'importe que son propre `_.styl` et les styles de base dépendants, sans dépendre de `@webc.site/web`
  - Composants interactifs et de mise en page (nommage PascalCase) : contiennent `_.js`, `_.styl`, `i18n/<langue>/README.md` et `demo/`, et exportent une interface de montage en fonction pure `(dom, ...args) => unmount`
  - `i18n/<langue>/_.nt` : entrées clé-valeur à plat sur un seul niveau, prenant en charge l'interpolation de modèle [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
  - `demo/` : point d'entrée d'aperçu indépendant, automatiquement ignoré lors de la compilation d'un paquet de téléchargement autonome ; les modules JS purs ne fournissent pas de démonstration
- `site/` : couche d'assemblage du site de démonstration des composants, voir [site/](../../site/) ; ne conserve que le routage, la récupération des données `/ls` et `/doc` ainsi que le squelette des pages ; toutes les interactions et états génériques sont réutilisés depuis `ui/`

## Composants intégrés

### Styles de base

- [Bg](../../ui/Bg/) : fond de canevas en soie douce sans couture
- [Btn](../../ui/Btn/) : système de boutons unifié en verre liquide
- [Lg](../../ui/Lg/) : matériau de base en verre liquide et jetons de design

### Composants interactifs

- [Back](../../ui/Back/) : bouton de retour circulaire en verre dépoli
- [Box](../../ui/Box/) : fenêtre modale (prise en charge du masque, du bouton de fermeture et de la fermeture par Échap)
- [Card](../../ui/Card/) : cartes et listes en verre mat sans couture
- [Copy](../../ui/Copy/) : composant de bouton d'icône de copie en un clic (avec bulle d'info et réinitialisation automatique)
- [I18n](../../ui/I18n/) : bouton de bascule multilingue et fenêtre de sélection à défilement virtuel
- [Nav](../../ui/Nav/) : barre de navigation transparente, flottante et collée en haut
- [Pop](../../ui/Pop/) : composant léger de bulle d'information flottante en verre
- [Scroll](../../ui/Scroll/) : conteneur léger de barre de défilement virtuelle superposée sur les deux plateformes
- [Search](../../ui/Search/) : composant de recherche de panneau de commandes global (mise à jour sans rechargement lors du changement de langue)
- [Select](../../ui/Select/) : sélecteur déroulant en verre liquide (prise en charge de l'actualisation dynamique des options)
- [Tab](../../ui/Tab/) : composant de bascule d'onglets (prise en charge des angles concaves sans couture et de la persistance)
- [Toast](../../ui/Toast/) : barre de notification légère empilable (états normal et erreur)

### Mise en page du contenu

- [Code](../../ui/Code/) : conteneur d'affichage de code en thème clair avec copie en un clic
- [H1](../../ui/H1/) : en-tête de titre métallique en dégradé, centré
- [Md](../../ui/Md/) : composant de rendu Markdown léger et sécurisé
- [O](../../ui/O/) : sous-titre de section en anneau bleu

### Outils JS purs

- [key](../../ui/key/) : détection de l'état de saisie clavier et déclenchement d'accessibilité
- [outTap](../../ui/outTap/) : écoute des clics en dehors d'un élément
- [route](../../ui/route/) : routage mono-page léger basé sur l'API History
- [rx](../../ui/rx/) : conteneur de valeurs réactives minimaliste et abonnements dérivés
- [scrollHide](../../ui/scrollHide/) : masquage au défilement vers le bas et affichage au défilement vers le haut
- [store](../../ui/store/) : lecture/écriture locale persistante de paires clé-valeur

## Tests et validation

Exécuter `bun test` à la racine du dépôt lance l'ensemble des tests, couvrant :

- Réécriture en phase de compilation de `$i18n`, analyse des dépendances et validation `.nt`
- Exécution sans interface graphique des composants Web et Lynx (incluant la bascule de langue inter-thread et la persistance des classes d'état)
- Garde-fou de packaging sans avertissement du `main.lynx.bundle` Lynx pour l'ensemble des composants `ui/`
- Compilation de distribution en deux étapes (`dl` -> `pub` -> `add`), flux CLI et compilation du site de démonstration statique autonome

## Configuration de traduction

Lors de l'exécution de `webc tran` ou du passage de `--tran` dans la commande de construction, les entrées `.nt` et la documentation sont traduites via [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Exemple [i18n.nt](../../i18n.nt) à la racine du dépôt :

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir` : caractère générique des répertoires de traduction à analyser
- `from` : code de la langue source
- `to` : liste des codes de langue cibles ; si omise, traduction vers toutes les langues cibles intégrées à l'outil

Pour la documentation des interfaces de chaque sous-paquet et la liste complète des paramètres en ligne de commande, voir [Documentation CLI](../../pkg/cli/i18n/zh/README.md).
