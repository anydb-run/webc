# Asünkroonse mooduli kinnitamine ja korduskatsega laadija

Puhta JS-i asünkroonne liivakastimontaažitööriist, mis kuvab montaaži ajal automaatselt puhta CSS-i põhineva [Load](../Load/) laadimisanimatsiooni ning käsitleb dünaamiliste `import()`-ide võistlusolukordade tühistamist, vigade püüdmist ja uuesti proovimise nupu kuvamist; desmonteerimisel vabastab see automaatselt alamoodulite elutsüklid.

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
