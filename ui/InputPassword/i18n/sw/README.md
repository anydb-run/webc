# Sanduku la kuingiza linayoweza kuonyesha nenosiri

Endesha `webc add InputPassword`. Kipengele kinatumia upya lebo inayoelea ya [Input](https://webc.site/zh/ui/Input) na sanduku halisi la kuingiza. Bofya ikoni ya jicho upande wa kulia ili kubadilisha kati ya kuonyesha na kuficha, huku ukihifadhi thamani ya kuingiza na mahali pa mshale.

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('Nenosiri jipya', 'Tafadhali ingiza nenosiri jipya')
```

- `InputPassword(dom, value?, cls?)` inaficha nenosiri kwa sifa, na thamani ya awali ni tupu. `cls` inakumbatia mitindo ya [Input](https://webc.site/zh/ui/Input) kama vile `Sm` na `Err`.
- Uingiaji kwa sifa unatumia `current-password`. Wakati wa kujisajili au kurejesha nenosiri, weka `input.autocomplete` kuwa `new-password`.
- `init(label, hint?)` inasasisha lebo na uongozo wa kulenga kwa mara moja, na ikiwa uongozo haujatolewa, uongozo wa zamani unafutwa. Inaweza kuitwa ndani ya kazi ya kurudisha ya `$i18n`. Maandishi ya kusoma skrini ya kitufe cha kuangalia yasasishwa na kipengele hicho mwenyewe.
- Wakati `input.disabled = true` imewekwa, kitufe cha kuangalia kinafichwa. Kuita `unmount()` kunafuta nenosiri, kunatoa nodi na wasikilizaji.
