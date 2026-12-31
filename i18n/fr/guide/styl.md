# Normes de style et de conception sans couture

Basé sur les jetons de conception de [Lg](../../../ui/Lg/), le canevas sans couture de [Bg](../../../ui/Bg/) et le système de boutons de [Btn](../../../ui/Btn/), maintenir les styles concis et réutilisables, sans réécrire manuellement les dégradés et les tailles.

## 1. Réutilisation des composants de style de base et des jetons de variables

- Les paramètres de couleur, de dégradé et de mise en page réutilisés à plusieurs endroits doivent de préférence utiliser les variables principales définies de manière concise dans `:root` via `Lg` (avec des valeurs par défaut de repli afin de préserver l’aperçu indépendant de chaque composant) ; les valeurs visuelles locales propres à un seul composant s’écrivent directement dans le fichier `_.styl` du composant :
  - Hiérarchie des couleurs : `var(--c-ink, #111)`, `var(--c-txt, #333)`, `var(--c-sub, #666)`, `var(--c-meta, #86868b)`, `var(--c-line, #00000014)`
  - Accents et retours : `var(--c-main, #0071e3)`, `var(--c-ok, #0a7c50)`, `var(--c-err, #dc2626)`
  - Surfaces et en-têtes : `var(--bg-glass)`, `var(--bg-main)`, `var(--bg-head)`, `var(--sh-head)`
  - Rythme de mise en page : `var(--w-max)`, `var(--pad-x)`, `var(--inset-x)`, `var(--sp-sec)`
- Les styles de boutons sont unifiés via `import '../Btn/_.js'` en JS avec réutilisation des classes ; il est interdit de réécrire les tailles et les fonds de boutons dans les composants métier ou dans `demo/_.styl` :
  - `.Btn` / `.Btn.Main` / `.Btn.Err` : boutons standard, principal et d'alerte
  - `.BtnC` : bouton d'outil flottant circulaire de `44x44px` (partagé par `Back`, `I18nBtn`, `SearchBtn`)
  - `.BtnIco` : bouton d'icône en ligne de `32x32px` (`flex-shrink: 0` automatique pour éviter le pliage)
- Les fonds de débogage de page ou de composant isolé réutilisent le canevas de soie satinée sans couture via `import '../Bg/_.js'` en JS ; ne pas copier-coller de dégradé de fond.

## 2. Périmètre et prévention des conflits de classes

- Tous les styles sont écrits sous la classe racine du composant lui-même (ex. `.Card`, `.Tab`, `.Box`).
- Interdit de donner à une classe interne d'un composant le même nom qu'une classe racine d'un autre composant, afin d'éviter les interférences de styles lors du montage combiné :
  - La coquille de contenu du pop-up `Box` utilise `.BoxCard`, sans chevauchement avec `.Card` du composant `Card`
  - La barre d'onglets `Tab` utilise `.TabNav`, sans chevauchement avec `.Nav` du composant `Nav` (afin d'éviter l'héritage de `pointer-events: none`)
  - Les entrées de démonstration `Scroll` utilisent `.Item`, sans chevauchement avec `.Card`
- Interdit de faire des `@import` intercomposants dans `_.styl` ou `demo/_.styl` ; les styles dépendants sont importés automatiquement via `import '../Other/_.js'` en JS.

## 3. Détails de conception en verre liquide sans couture

- Supprimer les grands blocs blancs imbriqués : le contenu est mis en page directement sur le canevas fluide `Bg`, en évitant les grands panneaux à fond blanc épais et les barres de titre blanches pleine largeur.
- Les menus déroulants utilisent la surcouche en verre dépoli personnalisée `.SelMenu` de [Select](../../../ui/Select/), afin d’éviter l’apparition directe du menu natif noir du navigateur `<select>`, qui nuirait à la qualité visuelle.
- Détails pour mobile et alignement :
  - Le conteneur de liste `.CardLi` du pop-up de recherche est aligné avec une déviation nulle par rapport aux bords gauche et droit du champ `.SearchHead` en haut
  - Sur mobile, le pop-up de recherche est aligné en haut pour éviter le clavier virtuel ; la taille du champ est d'au moins `16px` pour empêcher le zoom automatique iOS
  - Les grilles sur écran étroit se replient automatiquement en une seule colonne, garantissant `scrollWidth <= innerWidth`

## 4. Exigences de rédaction pour Stylus, les polices et les ressources

- Il est interdit de définir `font-family` dans les fichiers `.styl` des composants ordinaires et de `demo/` ; la police variable en ligne utilisée sur l’ensemble du site est injectée de manière centralisée via le champ `css:` de [site.nt](../../../site/site.nt) (le chargement par défaut inclut la police sans empattement `t` et la police à chasse fixe `c` du pack de polices `18s`), et [Bg](../../../ui/Bg/) définit uniformément, via `@layer base`, la police globale, l’héritage de police des contrôles de formulaire ainsi que la classe utilitaire à chasse fixe `.Mono` (pour tout affichage ou toute saisie en chasse fixe, ajoutez systématiquement la classe `Mono` ou utilisez `<code>`/`<pre>`).
- Rédiger les propriétés CSS standardes sans ajouter manuellement le préfixe `-webkit-` ; utiliser exclusivement `px` pour les unités de longueur en style (les unités `rem`, `em`, `pt`, `cm` sont interdites, sauf le pourcentage `%` et les contraintes de viewport `dvh`/`vw`) ; privilégier les valeurs entières pour les dimensions en pixels. `bun i` installe automatiquement le hook git `pre-commit`, qui vérifie à chaque commit les fichiers `.styl`/`.css` modifiés et signale les unités non conformes.
- Stylus n'utilise que l'indentation de base et les variables ; les fonctions personnalisées et les mixin complexes sont interdits.
- Les flèches en chevron, coches et icônes de suppression circulaires génériques sont fournies par `Lg` via respectivement `var(--ico-chevron)`, `var(--ico-check)` et `var(--ico-clear)`. Ajuster la direction, la taille et la couleur en CSS. La flèche pointe par défaut vers la droite ; les boutons de retour et d'avance doivent prendre en charge la mise en page de droite à gauche.
- Les icônes statiques sont placées dans `ui/<Comp>/svg/` et les icônes de démonstration dans `demo/svg/`. Les styles référencent les fichiers via `url('./svg/name.svg')` ; les icônes en couleur utilisent `background-image`, et les icônes qui changent de couleur avec le texte utilisent `mask-image` et `background-color currentColor`. Le JS ne fait que basculer des classes ou des paramètres géométriques dynamiques.

## 5. Compression et distribution SVG

- Exécuter `bun i` dans ce dépôt installe automatiquement le hook `pre-commit`. Lors du commit, SVGO ne compresse que les SVG à l'index, en conservant les ID d'éléments et les chemins distincts. Si le même fichier comporte des modifications non validées, le hook ne met à jour que l'index. SVGO n'est jamais exécuté pendant le développement, la compilation ou l'exécution dans le navigateur.
- Référencer directement les fichiers SVG, sans écrire de Base64 ni d'échappements à la main. L'outil de build encode les graphiques inline en Data URL texte, en échappant les caractères `#` dans les couleurs, `%` dans les dimensions, etc., tout en conservant le `#id` suivant le nom du fichier.
- `webc dl` conserve les fichiers SVG et les chemins relatifs. `webc pub` inliné les graphiques exclusifs à un seul composant dans les styles de ce composant. Lorsqu'un même graphique est référencé par plusieurs composants, un fichier partagé `svg/<hash>.js` est généré et importé par les composants concernés.
- Les sites en ligne inlinent par défaut les SVG de moins de 4 Ko ; les graphiques plus volumineux sont émis séparément. Les graphiques inline dupliqués sont réutilisés via des variables CSS. Les applications hors ligne regroupent les graphiques dans `app.js`.
