# Daudzvalodu pārslēgšanas poga un virtuālās ritināšanas izvēles uznirstošais logs

Integrē `@i18n.site/lang` valodu sarakstu, izmantojot `Box` un `Scroll`, lai nodrošinātu valodu pārslēgšanu bez lapas atjaunināšanas.

Pēc pogas noklikšķināšanas vispirms tiek parādīts `Load`, tad tiek ielādēts valodu saraksts un ritināšanas komponents. Gaidīšanas laikā logu var aizvērt, bet ielādes neveiksmes gadījumā mēģinājumu var atkārtot uznirstošajā logā.

## Integrācijas pamatprincipi

Pielāgotas lietotnes sākumpunktā vispirms importējiet un izsaucciet `init(lang_li, from_lang, initial)` no `ui/$i18n/_.js`. `I18n(dom)` pēc noklusējuma izmanto izpildlaika valodu sarakstu. Norādot `code_li`, var ierobežot pieejamo valodu klāstu. Izvēles brīdī komponents vispirms izsauc `setLang(code)`, pēc tam izpilda fakultatīvo `onPick(code)` — šeit ir piemēroti atjaunināt adresi.

## Lietošanas piemērs

```js
const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Saskarnes apraksts

- Noklusējuma eksports `I18n(dom, code_li, pop_dom, onPick)`: piesaista valodu ikonas pogu un atgriež `unmount()`
- Nosauktais eksports `i18nOpen(pop_dom, code_li, onPick, onClose)` tieši atver valodu izvēles logu un atgriež aizvēršanas funkciju. Piemēram: `const close = i18nOpen(document.body, ['zh', 'en'], onPick)`.
