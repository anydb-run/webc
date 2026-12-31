# Segmentarea textului pe cuvinte și pe grafeme

Tipografia și animațiile pe grafeme partajează regulile de segmentare, păstrând spațiile, punctuația și pozițiile din textul original. Cuvintele scrise în formă continuă se potrivesc afișării pe cuvinte, iar semnele fonetice combinate și emjoile se potrivesc afișării pe grafeme.

```js
import { word, grapheme } from '../textSegment/_.js'

const parts = word(text, lang)
const glyphs = grapheme(text, lang)
```

Ambele funcții primesc textul original și o etichetă de limbă opțională, întorcând un rezultat de segmentare iterabil. Pentru fiecare segment, `segment` este fragmentul din textul original, iar `index` este poziția de început. Poziția de final se obține prin `index + segment.length` și poate fi transmisă direct în obiectul `Range` al unui nod de text. La segmentarea pe cuvinte, se poate citi și `isWordLike` pentru a stabili dacă fragmentul este un cuvânt.

Șirul gol produce zero segmente. Dacă eticheta de limbă este goală sau nevalidă, se folosește limba implicită a mediului de execuție. Dacă mediul nu dispune de `Intl.Segmenter`, se întoarce `undefined`, iar comportamentul de rezervă este ales de apelant. De exemplu, adaptarea dimensiunii fontului se face pe puncte de cod, iar animația pe cuvinte se bazează pe spațiile albe, pentru a evita despicarea cuvintelor scrise în formă continuă.

Fiecare granularitate reutilizează doar segmentatorul celei mai recente limbi. Schimbarea limbii nu modifică rezultele deja întorsese. Componentele nu păstrează textul original, deci nu este necesară nicio curățare.
