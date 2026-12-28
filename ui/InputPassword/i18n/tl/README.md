# Input box na makikita ang password

Patakbuhin ang `webc add InputPassword`. Ginagamit muli ng component ang floating label at native input box ng [Input](https://webc.site/zh/ui/Input). I-click ang icon ng mata sa kanan para i-switch ang pagpakita at pagtatago, na may pinapanatiling input value at cursor position.

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('Bagong password', 'Pakilagay ang bagong password')
```

- Itinatago ng `InputPassword(dom, value?, cls?)` ang password bilang default, at walang laman ang initial value. Sinusuportahan ng `cls` ang mga [Input style](https://webc.site/zh/ui/Input) tulad ng `Sm` at `Err`.
- Ginagamit ang `current-password` bilang default sa pag-login. Kapag nagpaparehistro o nagre-reset ng password, itakda ang `input.autocomplete` sa `new-password`.
- Pinapahusay ng `init(label, hint?)` ang label at focus hint nang sabay. Kung lalaktawan ang hint, aalisin nito ang lumang hint. Maaari itong tawagin sa loob ng `$i18n` callback. Ang screen reader text para sa view button ay awtomatikong ina-update ng component.
- Itinatago ang view button kapag itinakda ang `input.disabled = true`. Kapag tinawag ang `unmount()`, nililinis nito ang password at inaalis ang node at mga listener.
