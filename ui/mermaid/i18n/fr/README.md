# Convertir les diagrammes Mermaid en SVG

Dans la zone de démonstration, basculez entre les branches de cache, la reprise après échec et les groupes de services ; il suffit d'éditer le code source pour obtenir un aperçu. Chaque exemple conserve ses modifications de manière indépendante ; cliquer sur « Restaurer l'exemple » ne réinitialise que l'exemple courant.

Le navigateur et le serveur peuvent générer directement des diagrammes, sans accéder aux éléments de la page. Le composant Markdown `Md` ne charge le moteur de rendu que lorsqu'il rencontre un bloc de code `mermaid`.

```js
const svg = mermaid(`flowchart TD
  subgraph api["Couche d'accès"]
    direction LR
    A["Passerelle<br>9000"] --> B["Service"]
  end
  B ==>|Écriture| C[("Stockage")]`)
```

- `mermaid(src)` renvoie de manière synchrone une chaîne SVG. Si le type de diagramme n'est pas pris en charge ou s'il n'y a aucun nœud, une chaîne vide est renvoyée et `Md` conserve le bloc de code d'origine.
- `isFlowchart(src)` vérifie uniquement la présence d'une déclaration `flowchart` ou `graph` ; lorsqu'il est utilisé seul, il ne charge ni le moteur de disposition ni le code de dessin.
- Pour lire les coordonnées des nœuds, il est possible d'appeler successivement `parseFlow(src)`, `layoutGraph(parsed)` et `renderSvg(layout)`. En cas d'échec de l'analyse, `parseFlow` renvoie `null`.

## Disposition

- Les directions `TD`, `TB`, `BT`, `LR` et `RL` sont prises en charge. Pour les groupes imbriqués, la direction peut être spécifiée individuellement à l'aide de `direction`.
- Le titre du groupe est placé au-dessus du cadre, et le trait court de gauche est aligné avec celui-ci. Les connexions inter-couches contournent l'extérieur des couches intermédiaires. Sur les écrans étroits, il est possible de faire défiler horizontalement le diagramme à l'intérieur de `Md`.
- Les espaces de part et d'autre d'une connexion sont facultatifs, par exemple `A-->B`. Utilisez `A & B --> C` pour fusionner des branches et `A -.->|Reprendre| A` pour dessiner une boucle auto-référencée.
- Les nœuds peuvent être séparés sur plusieurs lignes au moyen de `<br>`, `\n` ou d'un saut de ligne entre guillemets. La première ligne affiche le nom, les lignes suivantes affichent la description en corps plus petit.
- Les nœuds rectangulaires, rectangulaires à coins arrondis, en forme de capsule, cylindriques, losangiques, circulaires et de sous-processus sont pris en charge, tout comme les lignes pleines, pointillées, épaisses et les flèches bidirectionnelles.

Un nœud peut également s'écrire `A@{ shape: cyl, label: "数据库" }`. Les formes non prises en charge affichent l'étiquette dans un rectangle. Les connexions peuvent porter un numéro ; les animations et les courbes personnalisées ne sont pas encore gérées.

## Extensions et vérification

- Lors de l'ajout d'une syntaxe de nœud, enregistrez les délimiteurs de début et de fin ainsi que le nom de la forme dans la table des formes de `node.js`. Placez les délimiteurs de début les plus longs avant les plus courts ; par exemple, faites correspondre `[[` avant `[`.
- `scan.js` localise les limites des instructions, des attributs et des étiquettes. Les virgules, points-virgules et sauts de ligne entre guillemets sont conservés ; les parenthèses dans les valeurs d'attributs peuvent être imbriquées. Le style reste validé séparément par `style.js`.
- `rank.js` parcourt les nœuds à l'aide d'une pile explicite et n'élimine les arêtes de retour et les arêtes redondantes qu'au moment de calculer les niveaux. `route.js` attribue les ports selon les connexions d'origine ; les courbes ne sont échantillonnées que lorsque le diagramme comporte des étiquettes de connexion.
- Après toute modification de la syntaxe ou de la disposition, exécutez `bun test test/mermaid.test.js test/dist.test.js` pour vérifier la structure du diagramme, les coordonnées et la taille des modules chargés à la demande. Servez-vous de la démonstration sur page pour revérifier les branches, les boucles auto-référencées et les groupes.

## Palette de couleurs

Le groupe le plus externe et les étiquettes de connexion sont transparents, les groupes imbriqués sont gris clair et les nœuds ont un fond blanc. Les connexions sont interrompues au niveau du cadre des étiquettes afin d'éviter de traverser le texte. Aucune ombre n'est appliquée par défaut.

- `--mmd-border` contrôle uniformément les cadres des groupes et des nœuds.
- `--mmd-accent` contrôle le trait court du titre, la ligne épaisse et leur étiquette ; par défaut, il reprend la couleur principale du site `--c-main`. `--mmd-line` contrôle les connexions ordinaires.
- `--mmd-fg` et `--mmd-sub` contrôlent respectivement le texte principal et le texte descriptif. Les étiquettes de connexion utilisent une police semi-grasse, leur cadre et leur texte partagent la même couleur, et l'épaisseur des lignes est ajustée en fonction de celle des traits du texte. Les étiquettes des lignes épaisses utilisent la couleur principale, tandis que les étiquettes ordinaires utilisent la couleur du texte descriptif.
- `--mmd-group` contrôle la couleur de fond des groupes imbriqués, et `--mmd-card` celle des nœuds. `--mmd-node` peut remplacer la couleur de fond des nœuds.
- Les couleurs de nœuds spécifiées dans le diagramme à l'aide de `style` ou `classDef` ont priorité sur les styles par défaut.
