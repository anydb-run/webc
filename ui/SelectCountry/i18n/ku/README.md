# Qutîya hilbijartinê ya lêgerînbar a welêt an herêmê

Ji lîsteya vebûyî rasterast hilbijêre, an jî navê zimanê niha, navê wî bi Îngilîzî, koda herêmê ya duhêjmarî an jî koda herêma telefonê binivîse da ku bigerî. Bi tîpên rêberiyê û Enter piştrast bike, bi Esc jî betal bike. Qada têketinê navê lokalîzekirî nîşan dide, û paşvegera fonksiyonê koda herêmê ya duhêjmarî ya stabîl vedigerîne.

```js
const country = SelectCountry(form)
```

```js
const country = SelectCountry(form, onChange, 'CA')
country.setVal('JP')
```

- `SelectCountry(dom, onChange?, value?)` bi xweber li gorî zimanê rûpela niha herêma destpêkê texmîn dike. Dema ziman tê guhertin, vebijark û peyva lêgerînê ya ku tê nivîsandin tên parastin.
- `input` boxa daxuyînê ya navxweyî ye. `getVal()` koda herêmê ya piştrastkirî vedigerîne. `isEditing()` nîşan dide ku lêgerîn li ser e.
- `setVal(code, notify = false)` hilbijartinê nû dike, bi default callback-ê çalak nake. `unmount()` node, listener û aboneya zimanê paqij dike.
- Hilbijêr ji [SelectSearch](https://webc.site/zh/ui/SelectSearch) ve karanîna klavyê û scrollbar-a vîrtûel dubare dike. Bi [InputPhone](https://webc.site/zh/ui/InputPhone) ve daneyên [country](https://webc.site/zh/ui/country) parve dike. Her herêm tena carekê tê nîşandan; herêmên cuda yên heman koda herêmê parve dikin dikarin bi awayekî cuda werin hilbijartin.
