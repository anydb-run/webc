# Wordmark en relief synchronisé avec l'icône

Partage avec l'icône principale l'appareil WebGPU, l'entrée pointeur et la boucle de trame. Le mot-symbole et le libellé se tracent simultanément, trait par trait, en commençant par un hachage en diagonale sur la maquette bidimensionnelle ; la maquette reste en place, tandis que le calque intermédiaire et le cadre stéréoscopique supérieur, plus élevé, se lèvent sous forme d'armature creuse, puis reçoivent un remplissage lent et décalé. Lorsque le volume retombe à sa position initiale, la maquette s'estompe. Au survol ou au toucher de n'importe quelle ligne, les deux lignes ondulent ensemble au même endroit et l'icône s'incline en conséquence.

```pug
.HeroRow
  .Stage3d.Logo3d.HeroMark(aria-hidden="true")
    canvas
  .H1
    h1.Stage3d.Word3d
      canvas(aria-hidden="true")
      span WebC
    .Brief= t.brief
```

```js
import word_svg from '../../ui/Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../../ui/Logo3d/js/const.js'

const unmount = Logo3d(mark, Word3d(track, word_svg, WORD_THEME))
```

Sur le conteneur parent, ne définir que `--hero-aspect` (rapport largeur/hauteur de la zone de dessin). La source SVG du mot-symbole est importée dans le JS via `?raw` ; la palette et l'épaisseur de trait sont transmises via le paramètre `theme`, `--hero-word` n'étant plus utilisé. Pour la mise en page du titre et du libellé, se reporter à [Hero](../../../Hero/i18n/zh/README.md).

- Exigences pour les glyphes SVG : toutes les lettres sont fusionnées de gauche à droite dans un même tracé, les contres épousent le contour externe, uniquement des coordonnées absolues `M/L/H/V/Q/Z` avec fermeture, les portées horizontales ne se chevauchant pas. Utiliser un dégradé vertical à trois tons (0 %, 55 %, 100 %) ; la première occurrence de `<use>` spécifie l'épaisseur d'écrasement et la couleur des parois latérales via `y`, la seconde trace la face de la lettre, toutes les couleurs étant exprimées en hexadécimal sur six chiffres.
- Fonction de synchronisation `track(out, pose)` : écrit les décalages définis dans les [paramètres de glyphes](../../../wgpu/draft/letter.js) et renvoie la progression de la [fiche 3D](../../../Text3d/i18n/zh/README.md) (0 à 1).
- [Avancement de la mise en forme](../../js/form.js) appelle par défaut `form(out, t)`, où `t` est la progression totale allant de 0 à 1. Lorsqu'il faut suivre le montage ou le démontage d'une icône, on utilise les [fonctions d'assemblage](../../js/assembly.js) `stack(out, gap, spacer, layer, frame, fill)` et `assembly(out, time, paper, face, written = 1)`. `assembly` renvoie `FORM`, qu'il suffit de passer directement à la fiche pour synchroniser l'écriture ; `written` indique le moment de fin d'écriture.
- `HATCH` contrôle la progression des hachures du brouillon, `GAP` et `SPACER` contrôlent l'espacement des entretoises et l'injection de liquide de la couche intermédiaire, `FRAME` contrôle l'épaisseur de l'ossature creuse de la couche supérieure, sans hachures, `FILL` contrôle le niveau principal du liquide et `LAYER` contrôle la distance entre la face du glyphe et le brouillon. Dans les [paramètres de projection](../../js/projection.js), `CLEARANCE` n'augmente que la hauteur de survol du titre principal, l'unité étant la hauteur de caractères.
- `SWEEP` contrôle la propagation des plis. `PULL`, `DUST` et `CLOCK` contrôlent les forces et les particules du côté proche de l'icône ; elles reviennent à zéro au repos.
- L'initialisation parallèle du mot-symbole et du libellé stéréoscopique est prise en charge ; après stabilisation des paramètres, la soumission cesse. En cas de désactivation des effets dynamiques, de sortie du viewport ou de perte de l'appareil, les glyphes masqués et le libellé complet sont restaurés.
