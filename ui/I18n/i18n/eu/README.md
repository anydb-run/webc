# Hizkuntza-aldaketa-botoia eta biragintzako hautaketa-leihatila

Integrazio `@i18n.site/lang` hizkuntza-zerrenda, `Box` eta `Scroll` elementuekin batera, berrkargatu gabe hizkuntza aldatzeko esperientzia eskaintzeko.

Botunea klikatu ondoren, lehenik `Load` leihoa agertzen da, eta ondoren hizkuntza-zerrenda eta scroll osagaia kargatzen dira. Itxaroten bitartean leihoa itxi daiteke; kargatzeak huts eginez gero, leihoaren barruan berriz saia daiteke.

## Integrazio-gakoak

Aplicazio pertsonalizatuaren sarrerako puntutik, lehenik `ui/$i18n/_.js` fitxategitik inportatu eta `init(lang_li, from_lang, initial)` deitu. `I18n(dom)` funtzioak, berez, exekuzio-denborako hizkuntza-zerrenda erabiltzen du. `code_li` adieraziz, eremua mugatu daiteke. Hautatzean, osagaiak lehenik `setLang(code)` deitzen du, eta ondoren, aukeran, `onPick(code)` exekutatzen du; helbidea hemen eguneratzeko egokia da.

## Erabilera-adibidea

```js
const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Interfazearen deskribapena

- `I18n(dom, code_li, pop_dom, onPick)` funtzioa lehenetsita esportatzen du: hizkuntzaren ikonoaren botoia muntatu eta `unmount()` itzultzen du
- Izendatutako esportazioa, `i18nOpen(pop_dom, code_li, onPick, onClose)`, zuzenean agertarazten du hizkuntza-hautaketaren leihoa eta itxiera-funtzioa itzultzen du. Adibidez: `const close = i18nOpen(document.body, ['zh', 'en'], onPick)`.
