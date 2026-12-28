# Pasahitza ikus daitekeen sarrera-kutxa

Exekutu `webc add InputPassword`. Osagaiak [Input](https://webc.site/zh/ui/Input) osagaiaren etiketa flotatzailea eta jatorrizko sarrera-kutxa berrerabiltzen ditu. Egin klik eskuineko begi-ikonoan pasahitza erakustea eta ezkutatzea txandakatzeko; sarrerako balioa eta kursoraren kokapena gordetzen dira.

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('Pasahitz berria', 'Sartu pasahitz berria')
```

- `InputPassword(dom, value?, cls?)` pasahitza ezkutatzen du lehenetsita, eta hasierako balioa hutsik dago. `cls` parametroak `Sm`, `Err` eta abar [Input estiloen](https://webc.site/zh/ui/Input) onartzen ditu.
- Saioa hastean, `current-password` erabiltzen da lehenetsita. Erregistratzeko edo pasahitza berrezartzeko, ezarri `input.autocomplete` balioa `new-password`-ra.
- `init(label, hint?)` funtzioak etiketa eta fokuratzeko iradokizuna aldatzen ditu aldi berean; iradokizuna baztertzen bada, aurrekoa garbitzen da. `$i18n` itzulera-funtzioan deitu daiteke. Osagaiak berak eguneratzen du ikusteko botoiaren pantaila-irakurketarako testua.
- Ezarri `input.disabled = true` ikusteko botoia ezkutatzeko. `unmount()` deitzeak pasahitza garbitzen du, eta nodoa zein entzuleak kentzen ditu.
