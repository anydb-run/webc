# Découpage du texte en mots et en graphèmes

La mise en page et les animations lettre par lettre partagent les règles de segmentation, en préservant les espaces, la ponctuation et les positions du texte d'origine. Les textes écrits en continu conviennent à l'affichage par mots, tandis que les diacritiques combinatoires et les émojis conviennent à l'affichage par graphèmes.

```js
import { word, grapheme } from '../textSegment/_.js'

const parts = word(text, lang)
const glyphs = grapheme(text, lang)
```

Les deux fonctions reçoivent le texte d'origine et une étiquette de langue facultative, et renvoient un résultat de segmentation itérable. Pour chaque segment, `segment` est l'extrait du texte d'origine et `index` la position de départ. `index + segment.length` donne la position de fin, transmissible directement à `Range` d'un nœud de texte. En découpage par mots, on peut également lire `isWordLike` pour déterminer s'il s'agit d'un mot.

Une chaîne vide produit zéro segment. Si l'étiquette de langue est vide ou invalide, la langue par défaut de l'environnement d'exécution est utilisée. Si `Intl.Segmenter` est absent, la valeur `undefined` est renvoyée et c'est à l'appelant de définir le comportement de repli. Par exemple, l'adaptation de la taille de police effectue le retour à la ligne par points de code, et les animations mot par mot découpent par espaces afin de ne pas séparer les textes écrits en continu.

Chaque granularité ne réutilise que le segmenteur de la langue la plus récente. Le changement de langue ne modifie pas les résultats déjà renvoyés. Le composant ne conserve pas le texte d'origine, aucun nettoyage n'est requis.
