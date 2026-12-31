# Knapp for språkveksling og popup for valg i virtuell rulling

Integrer språklisten fra `@i18n.site/lang` og kombiner den med `Box` og `Scroll` for en oppdateringsfri språkbytteopplevelse.

Etter at knappen er klikket, vises et `Load`-vindu først, deretter lastes språklisten og rullekomponenten. Vinduet kan lukkes mens man venter, og ved lastefeil kan man prøve på nytt i vinduet.

## Viktige integrasjonspunkter

For tilpassede app-inngangspunkter importerer og kaller du først `init(lang_li, from_lang, initial)` fra `ui/$i18n/_.js`. `I18n(dom)` bruker språklisten fra kjøretiden som standard. Angi `code_li` for å begrense utvalget. Ved valg kaller komponenten først `setLang(code)`, deretter den valgfrie `onPick(code)`. Dette er et passende sted å oppdatere adressen.

## Se eksempel nedenfor for hvordan du bruker dette.

```js
const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Grensesnittbeskrivelse

- Standardeksporterer `I18n(dom, code_li, pop_dom, onPick)`: Monterer språkikonknappen og returnerer `unmount()`
- Den navngitte eksporten `i18nOpen(pop_dom, code_li, onPick, onClose)` åpner språkvelgeren direkte og returnerer en lukkefunksjon. Eksempel: `const close = i18nOpen(document.body, ['zh', 'en'], onPick)`.
