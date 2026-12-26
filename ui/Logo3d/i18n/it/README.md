# Logo tridimensionale della homepage del sito

Supporta il tracing del contorno piano, la sezione a linee oblique, la colorazione liquida a strato ceramico, l'estrusione wireframe 3D, la colorazione liquida della faccia principale, nonché il logo 3D con fly-in a taglio obliquo, hover con effetto rimbalzo e riproduzione al clic. Tramite [Stage3d](../../../Stage3d/i18n/zh/README.md) si passa tra immagine statica e canvas; il rendering WebGPU è pilotato tramite [wgpu](../../../wgpu/i18n/zh/README.md) e, quando il dispositivo non è disponibile o l'effetto dinamico ridotto è attivo, viene visualizzato l'SVG integrato.

Il contenitore deve dichiarare contestualmente `Stage3d` e `Logo3d`, con la canvas come primo elemento figlio; la larghezza del contenitore si specifica tramite stili. L'SVG di riserva viene passato a [Stage3d](../../../Stage3d/i18n/zh/README.md) mediante `import` JS e montato esclusivamente in caso di riduzione degli effetti di movimento, indisponibilità di WebGPU o errore.

```html
<div class="Stage3d Logo3d" aria-hidden="true"><canvas></canvas></div>
```

```js
import word_svg from '../Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../Logo3d/js/const.js'

const unmount = Logo3d(host)

// Facoltativo: pilotare in sincronia il logotipo tridimensionale
const unmountWithWord = Logo3d(host, Word3d(track, word_svg, WORD_THEME))
```

- `Logo3d(host, companion)`: `host` è il contenitore con il canvas, `companion` è un componente opzionale di accompagnamento (ad es. [logotipo tridimensionale](../../../Word3d/i18n/zh/README.md)).
- Quando il logotipo viene passato in sincrono, titolo principale e descrizione iniziano a tracciarsi contestualmente e la linea di riferimento cava si estende con la progressione della scrittura. Il layer di base viene riempito in loco con tratteggio obliquo; a seguire si sollevano lo spessore intermedio più basso e la struttura superiore cava, priva di tratteggio e di altezza maggiore, poi si esegue l'iniezione in sequenza sfalsata e si riposa sul layer di base. Fare clic sull'icona per riprodurre l'animazione. La durata complessiva del testo si regola in `TITLE_DRAW` nella [scheda dei tempi](../../js/timing.js), senza modificare la velocità di ingresso dell'icona.
- Restituisce una funzione di dismissione idempotente `unmount()`; una volta chiamata, arresta il ciclo, stacca i puntatori e libera le risorse GPU.
