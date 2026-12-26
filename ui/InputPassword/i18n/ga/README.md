# Bosca ionchuir ina bhféadfar an focal faire a fheiceáil

Rith `webc add InputPassword`. Athúsáideann an comhpháirt lipéad snámhach agus bosca ionchuir dhúchasach ó [Input](https://webc.site/zh/ui/Input). Cliceáil ar an deilbhín súl ar dheas chun an focal faire a thaispeáint nó a cheilt; coinnítear an luach ionchuir agus suíomh an chúrsóra.

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('Focal faire nua', 'Cuir isteach focal faire nua')
```

- Ceileann `InputPassword(dom, value?, cls?)` an focal faire go réamhshocraithe agus bíonn an luach tosaigh folamh. Tacaíonn `cls` le stíleanna [Input](https://webc.site/zh/ui/Input) amhail `Sm` agus `Err`.
- Úsáidtear `current-password` go réamhshocraithe le haghaidh logála isteach. Agus clárú nó athshocrú an fhocail faire, socraigh `input.autocomplete` ar `new-password`.
- Nuashonraíonn `init(label, hint?)` an lipéad agus an fógra fócasaithe uair amháin; nuair a fhaightear an fógra ar lár, scriostar an seanfhógra. Féadfar é a ghairm laistigh de chúlghairm `$i18n`. Nuashonraíonn an comhpháirt féin téacs léitheoireachta an chnaipe féachana.
- Nuair a shocraítear `input.disabled = true`, ceiltítear an cnaipe féachana. Nuair a ghairtear `unmount()`, scriostar an focal faire agus baintear an nod agus na gluaiseachtaí éisteachta.
