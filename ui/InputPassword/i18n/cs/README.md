# Textové pole, u kterého lze zobrazit heslo

Spusťte `webc add InputPassword`. Komponenta znovu využívá plovoucí štítek a nativní vstupní pole z [Input](https://webc.site/zh/ui/Input). Kliknutím na ikonu oka napravo přepnete zobrazení a skrytí hesla; hodnota vstupu i poloha kurzoru se zachovají.

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('Nové heslo', 'Zadejte nové heslo')
```

- `InputPassword(dom, value?, cls?)` výchoze heslo skrývá, počáteční hodnota je prázdná. `cls` podporuje [styly komponenty Input](https://webc.site/zh/ui/Input), např. `Sm` a `Err`.
- Přihlašování výchoze používá `current-password`. Při registraci nebo resetování hesla nastavte `input.autocomplete` na `new-password`.
- `init(label, hint?)` najednou aktualizuje štítek i nápovědu při zaměření; vynecháte-li nápovědu, stará nápověda se odstraní. Lze volat v rámci zpětného volání `$i18n`. Text pro čtečky obrazovky u tlačítka pro zobrazení aktualizuje samotná komponenta.
- Při nastavení `input.disabled = true` se tlačítko pro zobrazení skryje. Voláním `unmount()` se heslo vymaže, uzel i posluchače se odstraní.
