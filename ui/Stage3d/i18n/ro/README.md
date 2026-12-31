# Pânză 3D și imagine statică de rezervă

Prin implicit, se inițializează direct WebGPU, fără a renderiza o imagine de umplere și fără a configura o așteptare de depășire. Doar în caz de efecte dinamice reduse, de WebGPU indisponibil, de eșec la inițializare sau desenare și de pierdere a dispozitivului, JS montează dinamic `<img class="StageFallback">`, iar acesta este eliminat automat după restabilizarea primului cadru.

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

- `fallback_url`: adresa SVG de rezervă statică, introdusă prin `import` din JS. CSS nu mai utilizează `::before` sau `--stage-image`.

- `poseMake()`: Creează starea de animație a acestei instanțe.
- `render(device, canvas, pose)`: Returnează asincron `[draw, stop, drop]`. Când nu poate trimite cadrul, `draw(force, rect)` returnează `false`; `drop()` poate elibera atașamentele temporare de randare în perioada de repaus.
- `animate(host, pose, frame, hide, connect)`: Leagă bucla de driver și intrările și returnează o funcție de curățare. Când `frame(force, rect, idle)` returnează o valoare falsă, acest cadru returnează `SKIP`, iar cadrul staționar returnează `STOP`; `hide?.()` este folosit pentru resetarea sincronă la ieșirea din viewport, ascunderea paginii sau reducerea efectelor de mișcare.
- `companion`: Canvas însoțitor opțional (de exemplu, [marcă 3D](../../../Word3d/i18n/zh/README.md)), primește `(device, host, pose)` și returnează `[sync, release, reset, connect, rest]` (ultimele două elemente pot fi omise). Dacă canvasul însoțitor eșuează, animația principală nu este afectată și continuă să ruleze.
- La prima montare, dacă este activată reducerea efectelor de mișcare, componenta nu solicită dispozitivul și se inițializează după restabilirea efectelor de mișcare. Când dispozitivul nu este disponibil, inițializarea eșuează, apare o excepție la desenare sau dispozitivul se pierde, se păstrează imaginea statică și nu se reîncearcă automat.
- Returnează funcția de demontare idempotentă `unmount()`; demontarea în timpul inițializării asincrone nu mai pornește bucla.

## Încărcarea scenelor la cerere

În vizualizarea paginii principale, importați `lazyStage` din `Stage3d/lazy.js`. Plasați importurile pentru randator, rețea și shader în modulul de scenă; funcția de montare exportată implicit primește un container și returnează o funcție de dezinstalare. Vizualizarea importă în prealabil stilurile de layout static.

```js
const mount = lazyStage(() => import('./scene.js'), logo_url)
const unmount = mount(host)
```

Când browserul nu oferă WebGPU sau utilizatorul a activat reducerea efectelor dinamice, se afișează doar imaginea de rezervă. După restabilirea efectelor dinamice, începe încărcarea scenei. În caz de eșec al importului, imaginea de rezervă rămâne; importul finalizat după dezinstalare nu va porni animația.
