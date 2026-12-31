# Asinkrone modulmontering en herlaaier met herlaaipogings

Wys [Load](../Load/) onmiddellik tydens laai; wys 'n herprobeerknoppie indien dit misluk. Nadat dit ontkoppel is, word laat resultate geïgnoreer.

## Belangrike integrasiepunte

Die verpligte parameters is die gasheer en `loader(signal)`. Die laaier gee 'n module terug; die module se verstude funksie aanvaar die gasheer en kan 'n ontkoppelfunksie teruggee. Die opsionele `onReady()` word uitgevoer ná 'n suksesvolle laai of nadat die herprobeerknoppie gewys is. `errTextGet()` verskaf die herprobeertekst. Nadat die ontkoppelfunksie aangeroep is, word laat modules nie meer gekoppel nie.

## Gebruiksvoorbeeld

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Laai misluk, klik om weer te probeer'
)
```

## Parameters en teruggawes

- `host`: die monteringsbak-element
- `loader`: 'n modulalaaiingsfunksie wat 'n Promise teruggee, `() => import(...)`, en wat standaard `(dom) => unmount` moet uitvoer
- `onReady`: opsionele voltooiingsaanroep (word geaktiveer nadat die modul suksesvol gemonteer is of die herlaaiknoppie weergegee is)
- `errTextGet`: opsionele funksie om die foutboodskap op te haal, `() => string`
- gee `unmount()` terug as die skoonmaakfunksie, wat onvoltooide laaipogings kanselleer en reeds gemonteerde sub-aansigte onttrek

## Laai modules en data gelyktydig

`lazyView(host, load, render, failed?, onReady?, target?)` wys die wagtoestand in 'n gewyde houer. Met elke poging word 'n nuwe `AbortSignal` aan `load` deurgegee. Na sukses word `render(result)` aangeroep; dit kan 'n opruimfunksie teruggee. Gee `failed(button, host)` aan indien 'n pasgemaakte herprobeerknoppie nodig is. `target` spesifiseer die knoop wat as besig gemerk word.

Roep `lazyDialog(card, load, render, failed?)` binne [Box](../Box/) se renderingsoproeppunt aan; dit fokus onmiddellik die pop-venster en merk dit as `aria-busy`. Gee die teruggegee opruimfunksie aan die pop-venster sodat die versoek tydens sluiting gekanselleer kan word.

```js
const close = Box((card) =>
  lazyDialog(
    card,
    (signal) => Promise.all([import('./detail.js'), readDetail(signal)]),
    ([{ default: detail }, data]) => detail(card, data)
  )
)
```

## Koppel na behoefte by bestaande inhoud

`lazyCached(host, un_li, [load, peek], render)` word saam met [preload](../preload/) gebruik. Wanneer daar reeds 'n kaskopie beskikbaar is, word dit sinchronies afgelewer; tydens die eerste laai word die vordering in 'n tydelike knoop vertoon. As die laai misluk, word die laaifunksie weer aangeroep wanneer daar op herprobeer geklik word. Plaas die skoonmaakfunksie van die sub-aansig in dieselfde `un_li`, sodat dit saam vrygestel word wanneer die bladsy verlaat word. Wanneer sinchroniese lees van die kaskopie nie nodig is nie, kan `lazySlot(host, un_li, load, render)` direk gebruik word.

## Parallel laai

`lazyGroup(host, un_li, load_li, render)` roep al die laaifunksies gelyktydig aan en deel een laaiverwarring. Nadat alle resultate gereed is, ontvang `render` die resultaatarray in die oorspronklike volgorde. As al die laaifunksies sinchronies terugkeer, word direk afgeraai. Wanneer 'n item misluk, kan die hele groep weer probeer word; saam met [loadCached](../preload/) kan reeds geslaagde resultate hergebruik word. Na ontlading word laat aankomende resultate geïgnoreer.

Die laaste opsionele parameter `progress` van `lazyCached` en `lazySlot` is standaard `true`. Vir bykomende inhoud wat nie die hoofbedrywing beïnvloed nie, kan `false` oorgedra word om die laaiverwarring weg te laat; die herproefknoppie word steeds vertoon wanneer dit misluk.
