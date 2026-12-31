# Driedimensionele kanvas en statiese terugvalprent

Staan WebGPU standaard direk op, sonder om 'n plekhouerprent te render en sonder om 'n wagtyd-tydperk in te stel. Slegs wanneer dinamiese effekte verminder is, WebGPU onbeskikbaar is, inisialisering of teken misluk, of die toestel verloor gaan, word `<img class="StageFallback">` dinamies deur JS gemonter en outomaties verwyder sodra die eerste raak herstel is.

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

- `fallback_url`: Die statiese terugval-SVG-adres wat deur 'n JS `import` ingevoer word. CSS gebruik nie meer `::before` of `--stage-image` nie.

- `poseMake()`: Skep die animasietoestand van hierdie instansie.
- `render(device, canvas, pose)`: Besluit asinsinklik `[draw, stop, drop]`. As 'n raam nie opgevoer kan word nie, terugbesluit `draw(force, rect)` `false`; `drop()` kan tydelike uitsendbykomstighede tydens rusfases vrystel.
- `animate(host, pose, frame, hide, connect)`: Koppel die aansturende lus en invoer en retourneer 'n opruimfunksie. Wanneer `frame(force, rect, idle)` 'n vals waarde retourneer, retourneer die huidige raam `SKIP`; 'n stilstaande raam retourneer `STOP`. `hide?.()` word gebruik vir sinchrone herstelling wanneer die element die sigbare gebied verlaat, die bladsy verborge word, of dinamiese effekte verminder word.
- `companion`: Opsionele byvoegende kanvas (byvoorbeeld [3D-woordmerk](../../../Word3d/i18n/zh/README.md)), ontvang `(device, host, pose)` en retourneer `[sync, release, reset, connect, rest]` (die laaste twee kan weggelaat word). As die byvoegende kanvas misluk, beïnvloed dit nie die aanhoudende uitvoering van die hoof-animasie nie.
- By die eerste koppel, indien verminderde dinamiese effekte geaktiveer is, vra die komponent nie 'n toestel aan nie; inisialisering vind eers plaas sodra die dinamiese effekte herstel is. As die toestel onbeskikbaar is, inisialisering misluk, 'n tekenfout optree, of die toestel verloor word, behou die statiese beeld en maak outomaties nie 'n nuwe poging nie.
- Retourneer 'n idempotente ontkoppelingsfunksie `unmount()`. Selfs as ontkoppeling tydens asinchrone inisialisering plaasvind, word die lus nie weer gestart nie.

## Laai die toneel na behoefte

Voer `lazyStage` in uit `Stage3d/lazy.js` in die tuisblad-aansig. Skuif die invoere van die tekenaar, rooster en skader na die toneelmodule; die verstekuitvoering is 'n monteringfunksie wat 'n houer ontvang en 'n ontkoppelingsfunksie teruggee. Die aansig voer die statiese uitlegstyle vooraf in.

```js
const mount = lazyStage(() => import('./scene.js'), logo_url)
const unmount = mount(host)
```

Wanneer die blaaier nie WebGPU beskikbaar stel nie, of wanneer die gebruiker verminderde dinamiese effekte ingeskakel het, word slegs die noodbeeld vertoon. Sodra dinamiese effekte herstel is, begin die toneel laai. Wanneer die invoer misluk, bly die noodbeeld behoue; 'n invoer wat pas ná ontkoppeling voltooi word, begin nie die animasie nie.
