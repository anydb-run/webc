# Skipta um eina stillingu

Það er hægt að skipta um stillingu með því að smella á textann, smella á stikann eða einbeita sér að honum og ýta á bil. Stikinn notar innbyggða kíkjuhólk og styður sendingu eyðublaðs, endurstillingu og lyklaborðsstýringu.

```js
const [input, init, unmount] = Switch(dom, true, showAvatar)
init('Fyrirhuguð mynd')
```

- `Switch(dom, checked, onChange)` er lokað sem staðlað. Þegar notandi skiptir um stillingu er valfrjálsa `onChange(checked)` kölluð og sannleiksgildi sent með.
- `init(text)` stillir sýnilegan merkingartexta og nafn fyrir skjálesara. Það má kalla þetta aftur þegar tungumáli er skipt án þess að stilling stikans breytist.
- Notaðu `input.checked` til að lesa eða stilla stöðuna. Gildisúthlutun í kóðinum vaktar ekki afturkall. Settu `input.disabled = true` til að gera stikann tímabundið óvirkan.
- Kallaðu `unmount()` til að fjarlægja hnútinn og atburðarhlustana.
