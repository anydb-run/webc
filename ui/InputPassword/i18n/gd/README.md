# Raon-in-chur far an gabh am facal-faire fhaicinn

Cuir an gnìomh `webc add InputPassword`. Tha am co-phàirt a' dèanamh a-rithist leubail snàmhach agus raon-in-chur tùsail [Input](https://webc.site/zh/ui/Input). Briog air ìomhaigh na sùla an deas gus am facal-faire a nochdadh no a falach, agus cumaidh e an luach-in-chur agus suidheachadh a' chùrsair.

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
`init('Facal-faire ùr', 'Cuir a-steach facal-faire ùr')`
```

- `InputPassword(dom, value?, cls?)` a' falach am facal-faire mar àbhaist, agus tha an luach tùsail falamh. Tha `cls` a' toirt taic do `Sm`, `Err` agus [stoidhlichean Input](https://webc.site/zh/ui/Input) eile.
- Mar àbhaist, cleachdar `current-password` airson logadh a-steach. Nuair a nì thu clàradh no ath-rèiteachadh a' fhacail-faire, cuir `input.autocomplete` gu `new-password`.
- `init(label, hint?)` a' ùrachadh na leubail agus an innse fòcais aig aon uair; ma thèid an t-innse a leigeil seachad, ghlantar an t-innse sean. Faodar a ghairm taobh a-staigh call-back `$i18n`. Ùraicheas am co-phàirt fhèin teacsa leughaidh-sgrìn a' phutain coimhead.
- Nuair a chuirear `input.disabled = true`, ghlantar am putan coimhead. Gairm `unmount()` gus an facal-faire a ghlanadh agus an nod agus na clasan-èisteachd a thoirt air falbh.
