# Knap til sprogskift og pop-up-vindue til valg i virtuel rulleliste

Integrér sproglisten fra `@i18n.site/lang` og kombiner den med `Box` og `Scroll` for at tilbyde en sprogskiftoplevelse uden sideopdatering.

Når knappen trykkes, vises først `Load`, hvorefter sproglisten og rullekomponenten indlæses. Vinduet kan lukkes undervejs, og ved fejl kan der forsøges igen i pop op-vinduet.

## Vigtige punkter ved integration

For en brugerdefineret applikationsindgang importeres og kaldes `init(lang_li, from_lang, initial)` først fra `ui/$i18n/_.js`. `I18n(dom)` bruger som standard sproglisten fra køretiden. Angivelse af `code_li` begrænser omfanget. Når der vælges et sprog, kalder komponenten først `setLang(code)` og derefter den valgfrie `onPick(code)`, hvilket er velegnet til at opdatere adressen her.

## Brugseksempel

```js
const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Beskrivelse af grænsefladen

- Standardeksporterer `I18n(dom, code_li, pop_dom, onPick)`: monterer sprogikonknappen og returnerer `unmount()`
- Den navngivne eksport `i18nOpen(pop_dom, code_li, onPick, onClose)` åbner direkte sprogvalgsvinduet og returnerer en lukkefunktion. F.eks. `const close = i18nOpen(document.body, ['zh', 'en'], onPick)`.
