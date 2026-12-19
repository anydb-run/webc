# Inntakssvið þar sem hægt er að skoða lykilorðið

Keyrðu `webc add InputPassword`. Grunnurinn endurnýtir fljótandi merkingu og upphaflegt inntakssvið [Input](https://webc.site/zh/ui/Input). Smelltu á augnahnappinn hægra megin til að skipta á sýningu og fellingu, en inntaksgildið og staða bendilsins varðveitast.

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('Nýtt lykilorð', 'Sláðu inn nýtt lykilorð')
```

- `InputPassword(dom, value?, cls?)` felur lykilorðið sjálfgefið, upphaflegt gildi er autt. `cls` styður [stíla Input](https://webc.site/zh/ui/Input) á borð við `Sm` og `Err`.
- Við innskráningu er `current-password` notað sjálfgefið. Við skráningu eða endurstillingu lykilorðs skaltu stilla `input.autocomplete` á `new-password`.
- `init(label, hint?)` uppfærir merkingu og ábendingu fyrir einbeitingu í einu skrefi. Ef ábendingin er sleppt er gömul ábendingin eytt. Þetta má kalla í `$i18n` afturkalli. Lestartexti skoðunarhnappsins er uppfærður af grunnum sjálfum.
- Þegar `input.disabled = true` er stillt fjalast skoðunarhnappurinn. Að kalla `unmount()` eyðir lykilorðinu og fjarlægir hnútinn og hlustarana.
