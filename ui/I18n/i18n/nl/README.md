# Knop voor talwisseling en pop-up voor selectie in virtuele scrollweergave

Integreer de taalenslijst van `@i18n.site/lang` en combineer deze met `Box` en `Scroll` voor een moeiteloze taalwisseling zonder de pagina te verversen.

Na het klikken op de knop verschijnt eerst een `Load`-pop-up, waarna de taallijst en het scrollcomponent worden geladen. Tijdens het wachten kunt u het venster sluiten; bij een laadfout kunt u in de pop-up opnieuw proberen.

## Kernpunten voor integratie

Een aangepaste applicatie-invoer importeert `init(lang_li, from_lang, initial)` vanuit `ui/$i18n/_.js` en roept het aan. `I18n(dom)` gebruikt standaard de runtime-taallijst. Het opgeven van `code_li` beperkt het bereik. Bij selectie roept het component eerst `setLang(code)` aan, waarna de optionele `onPick(code)` wordt uitgevoerd – geschikt om hier de URL bij te werken.

## Gebruiksvoorbeeld

```js
const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Interfacebeschrijving

- Standaard exporteert het `I18n(dom, code_li, pop_dom, onPick)`: koppelt de taalicoonknop en retourneert `unmount()`
- De genaamde export `i18nOpen(pop_dom, code_li, onPick, onClose)` opent direct het taalselectievenster en geeft de sluitfunctie terug. Bijvoorbeeld: `const close = i18nOpen(document.body, ['zh', 'en'], onPick)`.
