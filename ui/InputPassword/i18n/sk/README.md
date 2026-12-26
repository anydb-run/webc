# Zobrazenie textového poľa s možnosťou zobraziť heslo

Spustite `webc add InputPassword`. Komponent opätovne využíva plávajúce štítky a natívne vstupné pole z [Input](https://webc.site/zh/ui/Input). Kliknutím na ikonu oka vpravo prepínate zobrazenie a skrytie, pričom sa zachová vstupná hodnota aj pozícia kurzora.

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('Nové heslo', 'Zadajte nové heslo')
```

- `InputPassword(dom, value?, cls?)` predvolene skrýva heslo, počiatočná hodnota je prázdna. `cls` podporuje štýly [Input](https://webc.site/zh/ui/Input), napr. `Sm` a `Err`.
- Pri prihlasovaní sa predvolene používa `current-password`. Pri registrácii alebo resetovaní hesla nastavte `input.autocomplete` na `new-password`.
- `init(label, hint?)` naraz aktualizuje štítok aj nápovedu pri zameraní; vynechaním nápovedy sa stará nápoveda vymaže. Volateľné v spätnom volaní `$i18n`. Text pre čítačku obrazovky tlačidla zobrazenia aktualizuje samotný komponent.
- Pri nastavení `input.disabled = true` sa tlačidlo zobrazenia skryje. Volaním `unmount()` sa heslo vymaže, odstráni sa uzol aj počúvači.
