# Ŝanĝi unu agordon

Klaki la tekston, klaki la ŝaltilon aŭ fokusi ĝin kaj premi Spacon ĉiuj povas ŝanĝi ĝin. La ŝaltilo uzas originan kontrolkeston kaj subtenas formularan sendadon, resetadon kaj klavaran funkciadon.

```js
const [input, init, unmount] = Switch(dom, true, showAvatar)
init('Jam havas profilbildon')
```

- `Switch(dom, checked, onChange)` estas defaŭlte malŝaltita. Kiam la uzanto ŝanĝas ĝin, la opcia `onChange(checked)` estas alvokata kun bulea valoro.
- `init(text)` agordas la videblan etikedon kaj la nomon por ekranglegiloj. Ĝi povas esti denove alvokita dum ŝanĝo de lingvo; la stato de la ŝaltilo restas senŝanĝa.
- Uzu `input.checked` por legi aŭ agordi la staton. Asignado en kodo ne ekigas retroalvokon. Agordu `input.disabled = true` por provizore malebligi la ŝaltilon.
- Alvoku `unmount()` por forigi la nodon kaj eventajn aŭskultilojn.
