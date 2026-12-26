# webc

Système minimaliste de composants Web fonctionnels sans framework et chaîne d'outils de build.

Chaque composant dispose d'un répertoire indépendant contenant le code source, les styles, les entrées multilingues et un point d'entrée de prévisualisation ; l'étape de construction permet de produire des artefacts ESM natifs sans dépendance npm, directement téléchargeables et modifiables, ou importables via `import` depuis une URL en ligne.

Réécrit les appels à `$i18n` au moment de la compilation à l’aide de [oxc-parser](https://www.npmjs.com/package/oxc-parser) : en développement, les textes sont récupérés par nom de clé ; en production, par indice de tableau. Lors d’un changement de langue, les textes de l’interface sont actualisés sur place, sans rechargement de la page.

En phase de développement, les entrées sont chargées à la demande par composant avec prise en charge de la mise à jour à chaud ; les paquets de publication indépendants et les démos de composants chargent paresseusement les paquets de langue correspondants à la demande par composant ; les textes principaux du site sont fusionnés par langue en fichiers de hachage de contenu, téléchargeables de façon optionnelle vers un stockage d'objets ou écrits dans un répertoire local.

## Guide de développement

- [Processus de développement des composants](./dev.md) : architecture de réutilisation en quatre couches, création par trame, écriture de la logique et processus d'acceptation
- [Conventions de style et de conception en sans couture](./styl.md) : système de base `Lg`/`Bg`/`Btn`, prévention des conflits de noms de classes et spécifications du verre liquide
- [Guide de rédaction et de débogage des démos](./demo.md) : aperçu sans backend, multilingue à la demande, mise à jour à chaud et liste de vérification navigateur
- [Conventions de multilinguisme en phase de compilation et de documentation](./i18n.md) : format des entrées, macro `$i18n`, actualisation réactive des sources de données dynamiques et traduction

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

# Construire et prévisualiser localement le site statique indépendant (HTML + Islands + paquets de langue chargés paresseusement pour la démo)
webc site --preview

# Première étape : construire des composants lisibles, sans dépendance npm, téléchargeables dans dist/dl
webc dl

# Deuxième étape : construire depuis dist/dl des paquets à double couche pour référence par URL en ligne et publication npm dans dist/pub
webc pub

# Télécharger sans npm les composants et leurs dépendances depuis un CDN ou un répertoire local vers ext/webc (sans modifier package.json)
webc add Copy Toast
```

Vous pouvez également importer directement dans le navigateur ou le code front-end, via une URL en ligne, les produits de la deuxième étape de construction (les composants de style pur ne sont importés qu'à titre d'effets secondaires) :

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## Structure des paquets

- [@webc.site/3d](../../pkg/3d/) : compresseur de shaders WGSL, loader Rspack et outils de benchmark de validation WebGPU ; voir la [documentation des outils 3D](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/) : outil en ligne de commande intégrant le scaffolding, le débogage, la traduction, la construction en deux étapes, zéro téléchargement npm et le flux d'empaquetage du site statique
- [@webc.site/compile](../../pkg/compile/) : compilateur d'arbres syntaxiques abstraits `$i18n`, analyseur de dépendances importées et validateur de compilation des paquets linguistiques `.nt`
- [@webc.site/pugc](../../pkg/pugc/)：Compilateur de modèles Pug, génère des fonctions de rendu HTML côté serveur et des modules de DOM incrémental côté navigateur
- [@webc.site/rsbuild](../../pkg/rsbuild/) : plugin [Rsbuild](https://rsbuild.dev/) intégrant la validation Stylus, le générateur de bootstrap commun et la transformation de compilation de `$i18n`
- [@webc.site/site](../../pkg/site/) : moteur de génération de sites statiques et de sous-paquets de démonstration basé sur Pug et Markdown ; voir l’[interface de génération de sites](../../pkg/site/i18n/zh/README.md) pour plus de détails

## Répertoire des composants

- `ui/<nom_module>/` : tous les modules de premier niveau, citables et téléchargeables indépendamment, sont organisés à plat dans [ui/](../../ui/) :
  - Utilitaires en JS pur (nommés en lowerCamelCase, par exemple [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/), etc.) : par défaut, ils ne contiennent que `_.js` et `i18n/<langue>/README.md` (les modules nécessitant un essai interactif, comme `dom`, peuvent également inclure `demo/`), sans `_.styl`
  - Composants de style de base (classe `style`, nomenclature PascalCase) : ne contiennent que `_.styl` et un point d'entrée `_.js` sans aucune exportation JS (important son propre style et les styles de base dont il dépend), référencé directement via `import 'https://.../Load.js'`
  - Composants d'interaction et de mise en page (classe `ui`, nomenclature PascalCase) : comprennent `_.js`, `_.styl`, `i18n/<langue>/README.md` et `demo/`, et exportent une interface de montage basée sur des fonctions pures
  - `i18n/<langue>/_.nt` : entrées clé-valeur à plat sur un seul niveau, prenant en charge l'interpolation de modèle [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
  - `demo/` : point d'entrée d'aperçu indépendant et entrées `demo/i18n/<langue>/_.nt` dédiées à la démo, isolées automatiquement lors de la construction des paquets de composants `dl`/`pub` et des paquets de langue du site principal, non intégrées à la page d'accueil
- `site/` : couche d'assemblage du site de présentation des composants, voir [site/](../../site/), assemblage du squelette du site et des îles interactives basé sur [site.nt](../../site/site.nt) et les gabarits Pug

## Composants intégrés

### Styles de base

- [Badge](../../ui/Badge/) : badge en verre liquide
- [Bg](../../ui/Bg/) : fond de canevas en soie douce sans couture
- [Btn](../../ui/Btn/) : système de boutons unifié en verre liquide
- [DocGrid](../../ui/DocGrid/) : styles de grille documentaire en deux et trois colonnes
- [Hero](../../ui/Hero/) : styles de mise en page adaptative pour la section héro de la page d'accueil
- [Lg](../../ui/Lg/) : matériau de base en verre liquide et jetons de design
- [Load](../../ui/Load/) : animation de chargement circulaire en CSS pur et conteneur de remplissage

### Composants interactifs

- [Bar](../../ui/Bar/) Barre de progression du chargement en haut de page, affichée avec un délai
- [Back](../../ui/Back/) : bouton de retour circulaire en verre dépoli
- [Box](../../ui/Box/) : fenêtre modale (prise en charge du masque, du bouton de fermeture et de la fermeture par Échap)
- [BoxMd](../../ui/BoxMd/) Affiche des documents Markdown multilingues dans une fenêtre contextuelle
- [Auth](../../ui/Auth/) Gère les sessions multicomptes et permet d’intégrer, selon les besoins, la connexion par e-mail ou par téléphone, la connexion via des services tiers, l’inscription et la réinitialisation du mot de passe
- [Captcha](../../ui/Captcha/) Intégration du captcha par sélection de points via callback, avec prise en charge du mode incorporé, de la fenêtre modale et de la démonstration hors ligne
- [Captcha.api](../../ui/Captcha.api/) Intégration du captcha via HTTP binaire, avec un exemple de serveur Bun
- [Card](../../ui/Card/) : cartes et listes en verre mat sans couture
- [CmdTab](../../ui/CmdTab/) : conteneur de basculement d'onglets entre ligne de commande et source d'installation
- [Copy](../../ui/Copy/) : composant de bouton d'icône de copie en un clic (avec bulle d'info et réinitialisation automatique)
- [Http404](../../ui/Http404/) Fournit une page 404 interactive et des liens de retour
- [I18n](../../ui/I18n/) : bouton de bascule multilingue et fenêtre de sélection à défilement virtuel
- [Input](../../ui/Input/) : champ de saisie en verre liquide avec libellé flottant (prise en charge RTL et état d'erreur)
- [InputCode](../../ui/InputCode/) Envoie des codes de vérification et gère le compte à rebours avant renvoi pour chaque compte
- [InputPassword](../../ui/InputPassword/) Champ de saisie de mot de passe permettant d’afficher ou de masquer le texte
- [Menu](../../ui/Menu/) : menu de navigation latéral en verre dépoli
- [Nav](../../ui/Nav/) : barre de navigation transparente, flottante et collée en haut
- [NavMenu](../../ui/NavMenu/) : barre de navigation supérieure responsive et menu tiroir mobile
- [LinkMenu](../../ui/LinkMenu/) Menu de liens externes de la barre supérieure, prend en charge les icônes de plateforme et l'accès direct par lien unique
- [Pop](../../ui/Pop/) : composant léger de bulle d'information flottante en verre
- [Scroll](../../ui/Scroll/) : conteneur léger de barre de défilement virtuelle superposée
- [Search](../../ui/Search/) : composant de recherche de panneau de commandes global (mise à jour sans rechargement lors du changement de langue)
- [DropMenu](../../ui/DropMenu/) Déploie des actions à l’aide d’un bouton triangulaire ; prend en charge la navigation au clavier et les conteneurs à défilement
- [DropChoice](../../ui/DropChoice/) Menu déroulant à choix unique dont l’option active est signalée par une flèche à gauche
- [DropGrid](../../ui/DropGrid/) Déploie, à l’aide d’un bouton triangulaire, un menu d’icônes à disposition automatique
- [DropBar](../../ui/DropBar/) Regroupe dans un menu les boutons à icône qui ne tiennent pas sur la ligne, en fonction de sa largeur
- [Select](../../ui/Select/) : sélecteur déroulant en verre liquide (prise en charge de l'actualisation dynamique des options)
- [Side](../../ui/Side/) : panneau tiroir en verre dépoli coulissant depuis la gauche et la droite
- [Tab](../../ui/Tab/) : composant de basculement d'onglets (angles concaves sans couture, mise à jour des onglets et persistance)
- [TagFilter](../../ui/TagFilter/) Filtre les cartes de la chronologie par étiquette
- [Timeline](../../ui/Timeline/) : barre latérale de chronologie du blog groupée par année et tiroir mobile
- [Toast](../../ui/Toast/) : barre de notification légère empilable (états normal et erreur)
- [Toc](../../ui/Toc/) : panneau de table des matières flottant avec surlignage au défilement du corps de texte

### Mise en page du contenu

- [Code](../../ui/Code/) : conteneur d'affichage de code en thème clair avec copie en un clic
- [H1](../../ui/H1/) : en-tête de titre métallique en dégradé, centré
- [Md](../../ui/Md/) : composant de rendu Markdown léger et sécurisé (avec bouton de copie pour les blocs de code hydratés)
- [O](../../ui/O/) : sous-titre de section en anneau bleu

### Assets 3D

- [Logo3d](../../ui/Logo3d/) : logo 3D de la page d'accueil du site, avec biseau d'entrée, rebond au survol et relecture au clic
- [Stage3d](../../ui/Stage3d/) : conteneur de bascule entre canevas 3D et image de secours statique
- [Text3d](../../ui/Text3d/) : rendu de texte 3D multilingue
- [TextReveal](../../ui/TextReveal/) : animations d'apparition caractère par caractère et mot par mot
- [Word3d](../../ui/Word3d/) : logo typographique 3D synchronisé avec l'icône

### Outils JS purs

- [$i18n](../../ui/$i18n/) Charge les paquets linguistiques, change de langue et permet de s’abonner aux modifications des entrées ; voir l’[environnement d’exécution multilingue](../../ui/$i18n/i18n/zh/README.md) pour plus de détails.

- [dom](../../ui/dom/) Réutilise les nœuds, les événements et les fonctions de nettoyage
- [ease](../../ui/ease/) : progression d'animation, interpolation et fonctions d'easing
- [key](../../ui/key/) : détection de l'état de saisie clavier et déclenchement d'accessibilité
- [lazyMount](../../ui/lazyMount/) : montage paresseux au croisement du viewport pour les démos ou modules coûteux
- [link](../../ui/link/) : interception des liens même origine et marquage `_blank` pour les liens externes
- [markdown](../../ui/markdown/) : analyseur Markdown à machines à états sans regex et filtre de sécurité
- [math](../../ui/math/) : compilateur TeX vers MathML sans regex, chargé à la demande
- [net](../../ui/net/) : configure le préfixe d’API du site, les fonctions de transport et les fonctions de rappel des erreurs HTTP
- [outTap](../../ui/outTap/) : écoute des clics en dehors d'un élément
- [router](../../ui/router/) Gère le routage côté client, le chargement des pages et le changement de vues
- [rx](../../ui/rx/) : conteneur de valeurs réactives minimaliste et abonnements dérivés
- [scrollHide](../../ui/scrollHide/) : masquage au défilement vers le bas et affichage au défilement vers le haut
- [scrollSpy](../../ui/scrollSpy/) : suivi du défilement des positions des titres de document
- [store](../../ui/store/) : lecture/écriture locale persistante de paires clé-valeur
- [textFit](../../ui/textFit/) : mesure sur canevas hors écran et adaptation de la taille de police par programmation dynamique
- [textSegment](../../ui/textSegment/) : segmentation du texte par mots et graphèmes
- [wgpu](../../ui/wgpu/) : primitives d'exécution WebGPU légères et fragments de shaders partagés

## Tests et validation

Exécuter `bun test` à la racine du dépôt lance l'ensemble des tests, couvrant :

- Réécriture en phase de compilation de `$i18n`, balayage des dépendances, isolement des frontières d'entrées `demo/` et validation `.nt`
- Runtime de composants headless, analyseurs Markdown/MathML sans regex et basculement multilingue en temps réel
- Compilation de distribution en deux étapes (`dl` -> `pub` -> `add`), flux CLI et compilation du site de démonstration statique autonome

## Configuration de traduction

Lors de l'exécution de `webc tran` ou du passage de `--tran` dans la commande de construction, les entrées `.nt` et la documentation sont traduites via [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Exemple [i18n.nt](../../i18n.nt) à la racine du dépôt :

```nt
-
  dir: ./**/i18n
  from: zh
-
  dir: site/doc
  from: zh
```

- `dir` : caractère générique des répertoires de traduction à analyser
- `from` : code de la langue source
- `to` : liste des codes de langue cibles ; si omise, traduction vers toutes les langues cibles intégrées à l'outil

Pour la documentation des interfaces de chaque sous-paquet et la liste complète des paramètres en ligne de commande, voir [Documentation CLI](../../pkg/cli/i18n/zh/README.md).
