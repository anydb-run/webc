# Įvesties laukas, kuriame galima peržiūrėti slaptažodį

Paleiskite `webc add InputPassword`. Komponentas pernaudoja [Input](https://webc.site/zh/ui/Input) plaukiojantį žymę ir natyvinį įvesties lauką. Spustelėję akies piktogramą dešinėje, perjungiama rodymo ir slėpimo būsena, išlaikant įvestą vertę ir žymens padėtį.

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('Naujas slaptažodis', 'Įveskite naują slaptažodį')
```

- `InputPassword(dom, value?, cls?)` pagal numatymąjį nustatymą slepia slaptažodį, pradinė vertė tuščia. `cls` palaiko [Input stilius](https://webc.site/zh/ui/Input), pvz., `Sm`, `Err`.
- Prisijungiant pagal numatymąjį nustatymą naudojamas `current-password`. Registruojantis ar atkuriant slaptažodį, `input.autocomplete` nustatykite į `new-password`.
- `init(label, hint?)` vienu kartu atnaujina žymę ir fokusavimo patarimą; praleidus patarimą, senasis patarimas ištrinamas. Šią funkciją galima kviesti `$i18n` grąžinamajame kvietime. Peržiūros mygtuko ekrano skaitytuvo tekstą atnaujina pats komponentas.
- Nustačius `input.disabled = true`, peržiūros mygtukas paslepiamas. Iškviestas `unmount()` išvalo slaptažodį, pašalina mazgą ir klausytojus.
