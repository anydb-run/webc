# Flerspråkig bytteknapp og popup for val i virtuell rulling

Integrer språklista frå `@i18n.site/lang` og kombiner henne med `Box` og `Scroll` for å tilby ei oppleving med språkskifte utan sideoppfrisking.

Etter at ein har trykt på knappen, blir først `Load` vist, og deretter lastast språklisten og rullingskomponenten. Ein kan lukka medan ein ventar; ved lastingsfeil kan ein prøve på nytt i dialogruta.

## Integreringspoeng

Eigendefinert applikasjonsinngangspunkt importerer først frå `ui/$i18n/_.js` og kallar `init(lang_li, from_lang, initial)`. `I18n(dom)` brukar som standard språklisten ved køyring. Ved å spesifisere `code_li` kan ein avgrense omfanget. Når ein har valt, kallar komponenten først `setLang(code)`, deretter den valfrå `onPick(code)`, som passar for å oppdatere adressen her.

## Bruksempel

```js
const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Dokumentasjon av grensesnittet

- Standardeksport `I18n(dom, code_li, pop_dom, onPick)`: monterar språkikonknappen og returnerer `unmount()`
- Den namngitte eksporten `i18nOpen(pop_dom, code_li, onPick, onClose)` opnar direkte språkvalsdialogen og returnerer ein lukkefunksjon. Til dømes `const close = i18nOpen(document.body, ['zh', 'en'], onPick)`.
