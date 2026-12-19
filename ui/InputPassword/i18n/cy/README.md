# Blwch mewnbwn lle gellir gweld y cyfrinair

Rhedwch `webc add InputPassword`. Mae'r gydran yn aildefnyddio label sy'n llifo a'r blwch mewnbwn gwreiddiol o [Input](https://webc.site/zh/ui/Input). Cliciwch ar yr eicon llygad ar y dde i ddatgelu neu guddio'r cyfrinair, gan gadw'r gwerth mewnbwn a safle'r cursor.

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('Cyfrinair newydd', 'Rhowch y cyfrinair newydd')
```

- Mae `InputPassword(dom, value?, cls?)` yn cuddio'r cyfrinair yn ddiofyn, ac mae'r gwerth cychwynnol yn wag. Mae `cls` yn cefnogi `Sm`, `Err` a [ardystiadau Input eraill](https://webc.site/zh/ui/Input).
- Ar gyfer mewngofnodi, defnyddir `current-password` yn ddiofyn. Wrth gofrestru neu ailosod cyfrinair, gosodwch `input.autocomplete` i `new-password`.
- Mae `init(label, hint?)` yn diweddaru'r label a'r awgrym ffocws ar yr un pryd; os caiff yr awgrym ei heithrio, caiff yr hen awgrym ei glirio. Gellir ei galw o fewn y callback `$i18n`. Mae'r gydran ei hun yn diweddaru testun darllen sgrin y botwm gweld.
- Pan osodir `input.disabled = true`, cuddir y botwm gweld. Galwch `unmount()` i glirio'r cyfrinair a dileu'r nod a'r gwrando.
