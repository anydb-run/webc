# Dûmên guhertina zimanî û pencera hilbijartina skrola virtual

Lihevhatina lîsteya zimanên `@i18n.site/lang` bi `Box` û `Scroll` re, ezmûneke guherandina ziman bê nûvekirina rûpelê pêşkêş dike.

Piştî ku bişkojka tê klîkkirin, pêşî `Load` derdikeve, paşê lîsteya ziman û pêkhateya skrolê tê barkirin. Dema bendê dikare were girtin; heke barkirin têk biçe, di nav pencereya derketî de ji nû ve dikare were ceribandin.

## Xalên girêdanê

Di destpêka sepandina xweber de, pêşî ji `ui/$i18n/_.js` tê wergirtin û `init(lang_li, from_lang, initial)` tê banga kirin. `I18n(dom)` bi awayê bingehîn lîsteya zimanên dema xebatê bi kar tîne. Bi diyarkirina `code_li` rêjeyê dikare were sînordarkirin. Dema hilbijartinê, pêkhate pêşî `setLang(code)` bang dike, paşê `onPick(code)` ya vebijarkî pêk tîne; ev cihê guncav e ku li vir navnîşan were nûkirin.

## Mînaka bikaranînê

```js
const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Danasîna navberrûyê

- Bi awayê bingehîn `I18n(dom, code_li, pop_dom, onPick)` derdixe: bişkojka îkona ziman saz dike û `unmount()` vedigere
- Fonksiyona navkirî ya derxistinê `i18nOpen(pop_dom, code_li, onPick, onClose)` rasterast pencereya hilbijartina ziman derdixe û fonksiyona girtinê vedigere. Mînak: `const close = i18nOpen(document.body, ['zh', 'en'], onPick)`.
