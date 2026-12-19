# Vnosno polje, pri katerem je mogoče prikazati geslo

Zaženite `webc add InputPassword`. Komponenta ponovno uporablja plavajočo oznako in izvorno vhodno polje iz [Input](https://webc.site/zh/ui/Input). Z ikono očesa na desni strani preklopite med prikazom in skrivanjem gesla, pri čemer ostaneta ohranjena vnesena vrednost in položaj kazalca.

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('Novo geslo', 'Vnesite novo geslo')
```

- `InputPassword(dom, value?, cls?)` geslo privzeto skriva, začetna vrednost pa je prazna. `cls` podpira [sloge komponente Input](https://webc.site/zh/ui/Input), kot sta `Sm` in `Err`.
- Za prijavo se privzeto uporablja `current-password`. Med registracijo ali ponastavitvijo gesla nastavite `input.autocomplete` na `new-password`.
- `init(label, hint?)` hkrati posodobi oznako in namig za osredotočitev; če namig izpustite, se stari namig izbriše. Funkcijo lahko pokličete v povratnem klicu `$i18n`. Komponenta samostojno posodablja besedilo za bralnike zaslona gumba za prikaz.
- Ko nastavite `input.disabled = true`, se gumb za prikaz skriva. Klic `unmount()` počisti geslo ter odstrani vozlišče in poslušalce dogodkov.
