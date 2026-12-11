# Daudzvalodu pārslēgšanas poga un virtuālās ritināšanas izvēles uznirstošais logs

Integrē `@i18n.site/lang` valodu sarakstu, izmantojot `Box` un `Scroll`, lai nodrošinātu valodu pārslēgšanu bez lapas atjaunināšanas.

## Lietošanas piemērs

```js
const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Saskarnes apraksts

- Noklusējuma eksports `I18n(dom, code_li, pop_dom, onPick)`: piesaista valodu ikonas pogu un atgriež `unmount()`
- Nosauktais eksports `i18nOpen(pop_dom, code_li, onPick, onClose)`: tieši atver valodu izvēles logu
