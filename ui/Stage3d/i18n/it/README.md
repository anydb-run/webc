# Canvas 3D e immagine di riserva statica

Per impostazione predefinita, WebGPU viene avviato direttamente, senza rendere un'immagine segnaposto e senza impostare un timeout di attesa. Solo in caso di riduzione degli effetti dinamici, indisponibilità di WebGPU, errore di inizializzazione o di rendering, oppure perdita del dispositivo, il JS monta dinamicamente `<img class="StageFallback">`, che viene rimosso automaticamente dopo il ripristino del primo frame.

```html
<div class="Stage3d Mark" aria-hidden="true"><canvas></canvas></div>
```

```stylus
.Mark
  width 160px

  &>canvas
    inset 0
    width 100%
    height 100%
```

```js
import logo_url from './res/logo.svg'

const unmount = Stage3d(host, poseMake, render, animate, companion, logo_url)
```

- `fallback_url`: indirizzo SVG di fallback statico, importato tramite `import` JS. Il CSS non utilizza più `::before` né `--stage-image`.

- `poseMake()`: crea lo stato di animazione per questa istanza.
- `render(device, canvas, pose)`: restituisce in modo asincrono `[draw, stop, drop]`. Quando non è possibile commitare il frame, `draw(force, rect)` restituisce `false`; `drop()` può rilasciare gli allegati di rendering temporanei durante il periodo di inattività.
- `animate(host, pose, frame, hide, connect)`: lega il loop di animazione agli input e restituisce una funzione di pulizia. Quando `frame(force, rect, idle)` restituisce un valore falso, il frame corrente restituisce `SKIP`; un frame inattivo restituisce `STOP`; `hide?.()` è usata per il reset sincrono al lasciare la viewport, al nascondere la pagina o alla riduzione degli effetti dinamici.
- `companion`: canvas di accompagnamento facoltativo (ad es. [Wordmark tridimensionale](../../../Word3d/i18n/zh/README.md)), riceve `(device, host, pose)` e restituisce `[sync, release, reset, connect, rest]` (gli ultimi due possono essere omessi). In caso di fallimento della canvas di accompagnamento, la canvas principale continua a funzionare.
- Al primo mount, se è attiva la riduzione degli effetti dinamici, il componente non richiede il dispositivo; l'inizializzazione avverrà solo dopo il ripristino degli effetti dinamici. Se il dispositivo non è disponibile, l'inizializzazione fallisce, si verifica un errore di rendering o il dispositivo viene perso, mantenere l'immagine statica senza retry automatico.
- Restituisce la funzione di unmount idempotente `unmount()`; anche in caso di unmount durante l'inizializzazione asincrona, il loop non verrà più avviato.
