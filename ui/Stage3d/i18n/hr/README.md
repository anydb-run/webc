# 3D platno i statična rezervna slika

Standardno se direktno pokreće WebGPU, bez renderiranja placeholder slike, i bez postavljanja timeouta. Tek pri smanjenim animacijama, nedostupnosti WebGPU-a, neuspjehu inicijalizacije ili crtanja te gubitku uređaja, JS dinamički montira `<img class="StageFallback">`, koji se automatski uklanja nakon oporavka prvog framea.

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

- `fallback_url`: statička adresa SVG-a za zamjenu koja se uvodi putem JS `import`. CSS više ne koristi `::before` ni `--stage-image`.

- `poseMake()`: Stvara stanje animacije za ovu instanciju.
- `render(device, canvas, pose)`: Asinkrono vraća `[draw, stop, drop]`. Kada prikaz ne može biti poslan, `draw(force, rect)` vraća `false`; `drop()` tijekom mirnog razdoblja može osloboditi privremene priloške elemente za renderiranje.
- `animate(host, pose, frame, hide, connect)`: Povezuje vozački ciklus i ulaz te vraća funkciju za čišćenje. Kada `frame(force, rect, idle)` vraća lažnu vrijednost, okvir vraća `SKIP`, a mirovni okvir vraća `STOP`; `hide?.()` služi za sinkrono poništavanje prilikom napuštanja vidnog polja, skrivanja stranice ili smanjenja dinamičkih efekata.
- `companion`: Izborno popratno platno (npr. [trodimenzijski logotip](../../../Word3d/i18n/zh/README.md)) prima `(device, host, pose)` i vraća `[sync, release, reset, connect, rest]` (posljednje dvije stavke mogu se izostaviti). Neuspjeh popratnog platna ne utječe na nastavak rada glavnog platna.
- Pri prvom povezavanju, ako su smanjeni dinamički efekti aktivni, komponenta ne zahtijeva uređaj; inicializacija se odgađa dok se dinamički efekti ne povrate. Kada uređaj nije dostupan, kada inicializacija nije uspjela, pri grešci u crtanju ili kada se uređaj izgubi, statička slika se zadržava, a ne provodi se automatsko ponavljanje.
- Vraća idempotentnu funkciju za odvajanje `unmount()`; odvajanje tijekom asinkrone inicializacije također neće ponovno pokrenuti ciklus.
