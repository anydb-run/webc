# Logotipo tridimensionale sincronizzato con l'icona

Condivide con l'icona principale il dispositivo WebGPU, l'input del puntatore e il frame loop. Il wordmark e l'introduzione tracciano in sincrono ogni singolo tratto: si stendono prima linee diagonali sul progetto bidimensionale; il progetto resta in posizione, i distanziatori intermedi e il più elevato telaio tridimensionale superiore si sollevano come scheletri cavi, seguiti da un'infusione di liquido lenta e sfalsata. Quando il corpo solido torna in posizione, il progetto sbiadisce. Al passaggio del puntatore o al tocco di qualsiasi riga, le due righe nella stessa posizione ondulano insieme e l'icona si inclina di conseguenza.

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

Sul contenitore genitore impostare solo `--hero-aspect` (rapporto di aspetto del viewport). Il codice sorgente SVG del wordmark viene importato in JS tramite `?raw`; la palette colori e lo spessore del tratto vengono passati tramite il parametro `theme`, senza più utilizzare `--hero-word`. Per la tipografia di titolo e introduzione, vedere [Hero](../../../Hero/i18n/zh/README.md).

- Requisiti per i glifi SVG: tutte le lettere vanno unite in un unico percorso, da sinistra a destra; gli occhi aderiscono strettamente al contorno esterno; usare esclusivamente coordinate assolute `M/L/H/V/Q/Z` e chiudere il percorso; gli intervalli orizzontali non devono sovrapporsi. Utilizzare un gradiente verticale a tre colori con fermi al 0%, 55% e 100%; il primo `<use>` specifica lo spessore di estrusione e il colore della parete laterale tramite `y`, il secondo disegna la fronte; tutti i colori in esadecimale a sei cifre.
- Funzione di sincronizzazione `track(out, pose)`: scrive gli offset definiti dai [parametri del glifo](../../../wgpu/draft/letter.js) e restituisce l'avanzamento della [panoramica 3D](../../../Text3d/i18n/zh/README.md) (da 0 a 1).
- [Avanzamento della formatura](../../js/form.js) chiama di default `form(out, t)`, dove `t` è l'avanzamento totale da 0 a 1. Per seguire l'assemblaggio o lo smontaggio di un'icona, chiamare le [funzioni di assemblaggio](../../js/assembly.js) `stack(out, gap, spacer, layer, frame, fill)` e `assembly(out, time, paper, written = 1)`. `assembly` restituisce `FORM`, che passato direttamente all'introduzione consente una scrittura sincronizzata; `written` specifica il momento di completamento.
- `HATCH` controlla l'avanzamento delle diagonali dello schizzo di base, `GAP` e `SPACER` controllano lo spazio tra le guarnizioni del livello intermedio e l'iniezione del liquido, `FRAME` controlla lo spessore della struttura a guscio del livello superiore (senza diagonali), `FILL` controlla il livello principale del liquido, `LAYER` controlla la distanza tra il piano della lettera e lo schizzo di base. Il parametro `CLEARANCE` nei [parametri di proiezione](../../js/projection.js) aumenta solo l'altezza di sospensione del titolo principale, in unità di altezza del carattere.
- `SWEEP` controlla la propagazione delle pieghe. `PULL`, `DUST` e `CLOCK` controllano la sollecitazione e le particelle sul lato vicino all'icona; a riposo tornano a zero.
- Il wordmark e l'introduzione tridimensionale supportano l'inizializzazione parallela; una volta stabili i parametri, si interrompe la presentazione dei frame. Al disattivazione degli effetti dinamici, all'uscita dalla viewport o alla perdita del dispositivo, si ripristinano il glifo nascosto e l'introduzione completa.
