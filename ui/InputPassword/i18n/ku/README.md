# Qutiya têketinê ku tê de şîfre dikare were dîtin

`webc add InputPassword` bişopînin. Pêkhate etîketa herikbar û qutiya têketinê ya xwerû ya [Input](https://webc.site/zh/ui/Input) ji nû ve bi kar tîne. Bi klîkkirina îkona çavê ya li aliyê rastê nîşandan û veşartinê biguherînin; nirxa têketinê û cihê nîşander têne parastin.

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('Şîfreya nû', 'Ji kerema xwe şîfreya nû binivîsin')
```

- `InputPassword(dom, value?, cls?)` bi awayê bingehîn şîfre veşartî dike û nirxa destpêkê vala ye. `cls` piştgirî dide şêweyên [Input](https://webc.site/zh/ui/Input) wekî `Sm` û `Err`.
- Di têketinê de bi awayê bingehîn `current-password` tê bikaranîn. Di dema qeydkirinê an ji nû ve danîna şîfreyê de, `input.autocomplete` li ser `new-password` saz bikin.
- `init(label, hint?)` etîket û nîşandana fokusê carekê nû dike; heke nîşandan were derbaskirin, nîşandana berê tê paqijkirin. Ev fonksiyon dikare di nav vegerandina `$i18n` de were bangkirin. Nivîsa xwendina ekranê ya bişkoka dîtinê ji aliyê pêkhateyê ve bi xwe tê nûkirin.
- Dema ku `input.disabled = true` tê sazkirin, bişkoka dîtinê tê veşartin. Bi bangkirina `unmount()` şîfre tê paqijkirin û girêdan û guhdarîkirin tên rakirin.
