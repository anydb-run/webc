# Meertalige omskakelknoppie en virtuele rolkeusevenster

Integreer die `@i18n.site/lang` taallys en bied, saam met `Box` en `Scroll`, 'n taalomskakelervaring sonder herlaai.

Nadat op die knoppie geklik is, verskyn eers `Load`, waarna die taallys en rolkomponent gelaai word. Dit kan tydens die wagtyd gesluit word; indien laai misluk, kan dit binne die pop-up herprobeer word.

## Belangrike integrasiepunte

Vir aangepaste toepassings voer eers `init(lang_li, from_lang, initial)` in vanaf `ui/$i18n/_.js` en roep dit aan. `I18n(dom)` gebruik standaard die tydsgebruikstaallys. Deur `code_li` aan te dui, kan die omvang beperk word. Wanneer 'n item gekies word, roep die komponent eers `setLang(code)` aan en voer daarna die opsionele `onPick(code)` uit — geskik om die adres hier op te dateer.

## Gebruikvoorbeeld

```js
const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Koppelvlaktoelichting

- Verstek-eksport `I18n(dom, code_li, pop_dom, onPick)`: heg die taalikoonknoppie en gee `unmount()` terug
- Die benoemde uitvoer `i18nOpen(pop_dom, code_li, onPick, onClose)` open direk die taalkeusevenster en gee die sluitfunksie terug. Byvoorbeeld `const close = i18nOpen(document.body, ['zh', 'en'], onPick)`.
