# Parooli sisestusväli, mille sisu on nähtav

Käivitage `webc add InputPassword`. Komponent kasutab ümber [Inputi](https://webc.site/zh/ui/Input) libisevat silti ja loomulikku sisestusvälja. Paremal asuva silmaikooni klõpsamine lülitab parooli näitamise ja varjamise vaheldumisi, säilitades sisestatud väärtuse ning kursori asukoha.

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('Uus parool', 'Palun sisestage uus parool')
```

- `InputPassword(dom, value?, cls?)` peidab parooli vaikimisi ja algväärtus on tühi. `cls` toetab [Inputi stiile](https://webc.site/zh/ui/Input), näiteks `Sm` ja `Err`.
- Sisselogimisel kasutatakse vaikimisi `current-password`. Registreerimise või parooli lähtestamise ajal seadke `input.autocomplete` väärtusele `new-password`.
- `init(label, hint?)` uuendab korraga nii silti kui ka fookuse vihjet; vihje väljajätmisel eemaldatakse vana vihje. Funktsiooni saab kutsuda `$i18n` tagasisidefunktsioonis. Komponent uuendab ise ka vaatamisnupu ekraanilugeja teksti.
- Kui seadistada `input.disabled = true`, peidetakse vaatamisnupp. `unmount()` kustutab parooli ning eemaldab elemendi ja kuulajad.
