# Ndarja e tekstit sipas fjalëve dhe grafsëmave

Tipografia dhe animacioni karakter-për-karakter përdorin të njëjtat rregulla ndarjeje, duke ruajtur hapësirat, pikëzimin dhe pozicionet në tekstin origjinal. Teksti i lidhur është i përshtatshëm për shfaqje sipas fjalëve, ndërsa simbolet fonetike të kombinuar dhe emoji-t janë të përshtatshme për shfaqje sipas grafsëmave.

```js
import { word, grapheme } from '../textSegment/_.js'

const parts = word(text, lang)
const glyphs = grapheme(text, lang)
```

Të dyja funksionet pranojnë tekstin origjinal dhe një etiketë gjuheje opcionale dhe kthejnë rezultate të ndaruara të iterrueshme. Për secilën segment, `segment` është fragmenti i tekstit origjinal, ndërsa `index` është pozicioni i nisjes. Përdorni `index + segment.length` për të marrë pozicionin e mbylljes, i cili mund të kthehet drejtpërdrejt te `Range` i nyjes së tekstit. Kur ndahet sipas fjalëve, mund të lexohet edhe `isWordLike` për të përcaktuar nëse është fjalë.

Një varg bosh prodzon zero segmente. Kur etiketa e gjuhës është bosh ose e pavlefshme, përdoret gjuha e parazgjedhur e ambientit të ekzekutimit. Kur ambientet nuk kanë `Intl.Segmenter`, kthehet `undefined`, dhe thirrësi vendos sjelljen e rezervuar. Për shembull, përshtatja e madhësisë së fontit ndan rreshtat sipas pikave të kodit, ndërsa animacioni fjalë-për-fjalë ndan sipas hapësirave, duke shmangur ndarjen e tekstit të lidhur.

Secila granularitet ripërdor vetëm ndarësin e fjalëve të gjuhës së fundit. Ndërrimi i gjuhës nuk ndryshon rezultatet e kthyera. Komponenti nuk ruaj tekstin origjinal, prandaj nuk ka nevojë për pastrim.
