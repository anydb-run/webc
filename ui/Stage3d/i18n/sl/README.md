# 3D platno in statična rezervna slika

Po privzadom se WebGPU neposredno zažene, namestna slika se ne upodabi in čakalni čas se ne nastavi. Le v primeru zmanjšane animacije, nedostopnosti WebGPU, napake pri inicializaciji ali upodabljanju ter izgube naprave JS dinamično pripoji `<img class="StageFallback">`, ki se po obnovi prvega okvirja samodejno odstrani.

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

- `fallback_url`: naslov statične rezervne SVG datoteke, vnesen prek JS `import`. CSS ne uporablja več `::before` ali `--stage-image`.

- `poseMake()`: Ustvari animacijsko stanje za to instanco.
- `render(device, canvas, pose)`: Asinhronsko vrne `[draw, stop, drop]`. Če okvra ni mogoče oddati, `draw(force, rect)` vrne `false`; `drop()` med mirnim obdobjem sprosti začasne priloge za izris.
- `animate(host, pose, frame, hide, connect)`: Poveže gonilni krog in vhode ter vrne funkcijo za čiščenje. Ko `frame(force, rect, idle)` vrne lažno vrednost, ta okvir vrne `SKIP`; mirni okvir vrne `STOP`; `hide?.()` služi za sinhrono ponastavitev ob zapustanju vidnega območja, skriti strani ali zmanjšanih dinamičnih učinkov.
- `companion`: Izbirni spremljajoči platno (npr. [tridimenzionalni logotip](../../../Word3d/i18n/zh/README.md)), prejme `(device, host, pose)` in vrne `[sync, release, reset, connect, rest]` (zadnji dve sta izbirni). Napaka spremljajočega platna ne vpliva na nadaljnje delovanje glavnega platna.
- Ob prvi namestitvi, če so zmanjšani dinamični učinki vklopljeni, komponenta ne zahteva naprave; inicializacija se izvede šele po ponovni omogočitvi dinamičnih učinkov. Če naprava ni na voljo, inicializacija ne uspe, se pojavi napaka pri izrisu ali naprava izgine, se ohrani statična slika brez samodejnega ponovnega poskusa.
- Vrne idempotentsko funkcijo za odstranitev `unmount()`; odstranitev med asinhrono inicializacijo ne sproži ponovnega zagona kroga.
