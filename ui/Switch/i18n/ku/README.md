# Guherandina yek mîhengê

Bi klîkkirina nivîsê, bi klîkkirina têlîmê an jî piştî fokuskirinê bi zeliqandina valahiyê dikare were guherandin. Têlîmê checkbox-a xwezayî bi kar tîne û piştgirî dide şandina formê, vegerandinê û kiryarên klavyeyê.

```js
const [input, init, unmount] = Switch(dom, true, showAvatar)
init('Wêneya profîlê heye')
```

- `Switch(dom, checked, onChange)` bi xweber girtî ye. Dema bikarhêner têlîmê diguherîne, fonksiyona bijarte `onChange(checked)` tê gazîkirin û nirxa boolean tê derbas kirin.
- `init(text)` etîketa dîtinbar û navê ji bo xwendina ekranê destnîşan dike. Dema ziman tê guherandin, dikare careke din bê gazîkirin, lê rewşa têlîmê bê guherîn dimîne.
- Ji bo xwendin an danîna rewşê `input.checked` bi kar bînin. Danîna nirxê di kodê de callback nakeve xebitandinê. Bi danîna `input.disabled = true` têlîmê demkî tê çalak kirin.
- Bi gazîkirina `unmount()` node û guhdarvanên bûyeran tên rakirin.
