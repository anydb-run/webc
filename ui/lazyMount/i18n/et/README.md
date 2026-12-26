# Asünkroonse mooduli kinnitamine ja korduskatsega laadija

Laadimise ajal kuvatakse kohe [Load](../Load/), tõrke korral kuvatakse taaskäivitamise nupp. Pärast desinstallimist ignoreeritakse hilinenud tulemused.

## Ühendamise põhipunktid

Kohustuslikud parameetrid on host ja `loader(signal)`. Laadija tagastab mooduli, mille vaikimisi funktsioon võtab vastu hosti ja võib tagastada desinstallimise funktsiooni. Pärast edukat laadimist või taaskäivitamise nupu kuvamist täidetakse valikuline `onReady()`. `errTextGet()` tagastab taaskäivitamise teksti. Pärast desinstallimise funktsiooni kutsumist ei kinnitata hilinenud mooduleid enam.

## Kasutusnäide

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Laadimine ebaõnnestus, klõpsake korduskatseks'
)
```

## Parameetrid ja tagastusväärtused

- `host`: kinnitamise konteineri sõlm
- `loader`: mooduli laadimisfunktsioon, mis tagastab Promise'i `() => import(...)`, ning peab vaikimisi eksportima `(dom) => unmount`
- `onReady`: valikuline lõpetuskutse (käivitub pärast edukat kinnitamist või korduskatse nupu kuvamist)
- `errTextGet`: valikuline ebaõnnestumise teksti lugemise funktsioon `() => string`
- Tagastab `unmount()` puhastusfunktsiooni, mis tühistab poolelioleva laadimise ja eemaldab juba kinnitatud allvaated

## Moodulite ja andmete üheaegne laadimine

`lazyView(host, load, render, failed?, onReady?, target?)` kuvab ootuse seisundi spetsiaalses konteineris. Iga katse korral edastatakse `load`-ile uus `AbortSignal`. Edu korral kutsutakse `render(result)`, mis võib tagastada puhastusfunktsiooni. Kohandatud taaskäivitamise nupu jaoks edastage `failed(button, host)`. `target` määrab sõlme, millel kuvatakse hõivatuse olek.

Kutsuge [Box](../Box/) renderimiskutses `lazyDialog(card, load, render, failed?)` funktsiooni, see keskendab kohe hüpikakna ja märgib selle `aria-busy` olekuga. Andke tagastatud puhastusfunktsioon hüpikaknale, et päring saaks sulgemisel tühistada.

```js
const close = Box((card) =>
  lazyDialog(
    card,
    (signal) => Promise.all([import('./detail.js'), readDetail(signal)]),
    ([{ default: detail }, data]) => detail(card, data)
  )
)
```
