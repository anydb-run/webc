# Puhtalt CSS-il põhinev laadimisanimatsioon

Üksik `Load`-i kaasamine võimaldab kuvata ringikujulist laadimisanimatsiooni. Kui lehel on juba kaasatud `Lg`, rakendatakse selle värvilahendust ja klaasiefekti tausta; ringi värvi saab määrata ka `--c-load`-iga. Komponent kohandub automaatselt süsteemi seadetele, mis vähendavad dünaamilisi efekte, ning eksporditakse ilma JS-ajamita.

## Ühendamise põhipunktid

Asetage `Load`-i sõlm ootavasse piirkonda. Päringu alguses määrake konteinerile `aria-busy`, lõpus eemaldage indikaator ja taastage selle olek. Nupu sees kasutage `Load Sm`, määrake samal ajal ka natiivne `disabled`; kutsuja kontrollib, millal see taastatakse.

## Kasutusnäide

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Stiiliklasside kirjeldus

- `.Load`: vaikimisi `24x24px` ringikujuline laadimisindikaator
- `.Load.Sm`: kompaktne `16x16px` reasisene või nupu suurusega indikaator
- `.Load.Big`: silmatorkav `36x36px` laadimisindikaator
- `.LoadBox` kuvab laadimisanimatsiooni sisupiirkonna keskel; vaikimisi minimaalne kõrgus on `120px`.
- `.LoadBox.LoadFloat` kuvab laadimisanimatsiooni vaateakna keskel. See sobib etappideks, mil hüpikakna kood pole veel alla laaditud ja lehel puudub hüpikakna konteiner. See ei takista klõpsamisi.
