# Segmentazione del testo per parole e grafemi

La composizione tipografica e le animazioni carattere per carattere condividono le regole di segmentazione, preservando gli spazi, la punteggiatura e le posizioni del testo originale. I testi in forma concatenata si prestano alla visualizzazione per parola; i diacritici combinati e gli emoji si prestano alla visualizzazione per grafema.

```js
import { word, grapheme } from '../textSegment/_.js'

const parts = word(text, lang)
const glyphs = grapheme(text, lang)
```

Entrambe le funzioni accettano il testo originale e un tag linguistico opzionale, restituendo un risultato iterabile di segmenti. Per ciascun segmento, `segment` è un frammento del testo originale e `index` è la posizione iniziale. Con `index + segment.length` si ottiene la posizione finale, che può essere passata direttamente alla `Range` di un nodo di testo. Nella segmentazione per parola è inoltre possibile leggere `isWordLike` per verificare se si tratta di una parola.

Una stringa vuota produce zero segmenti. Se il tag linguistico è vuoto o non valido, viene utilizzata la lingua predefinita dell'ambiente di esecuzione. Se nell'ambiente manca `Intl.Segmenter`, viene restituito `undefined` e spetta al chiamante decidere il comportamento di fallback. Ad esempio, l'adattamento della dimensione del carattere interviene sul cambio riga per codici, mentre l'animazione parola per parola segmenta per spazi bianchi, evitando di spezzare testi concatenati.

Ogni livello di granularietà riusa solo il segmentatore della lingua più recente. Il cambio di lingua non modifica i risultati già restituiti. Il componente non conserva il testo originale, quindi non è necessaria alcuna operazione di pulizia.
