# Gumb za preklop jezikov in pojavno okno za izbiro z virtualnim pomikanjem

Integrira seznam jezikov iz `@i18n.site/lang` in s kombinacijo `Box` ter `Scroll` omogoča preklop jezika brez osveževanja strani.

Po kliku na gumb se najprej prikaže okno `Load`, nato pa se naložita seznam jezikov in komponenta za drsenje. Med nalaganjem je mogoče okno zapreti, ob neuspehu pa poskusiti znova neposredno v pojavnem oknu.

## Ključne točke integracije

Vstopna točka prilagojene aplikacije najprej uvozi in pokliče `init(lang_li, from_lang, initial)` iz `ui/$i18n/_.js`. `I18n(dom)` privzeto uporablja seznam jezikov v času izvajanja. Z določitvijo `code_li` je mogoče omejiti obseg. Ob izbiri komponenta najprej pokliče `setLang(code)`, nato pa izvede neobvezni `onPick(code)`, zato je to primerno mesto za posodobitev naslova.

## Primer uporabe

```js
const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Opis API

- Privzeti izvoz `I18n(dom, code_li, pop_dom, onPick)`: pripne gumb z jezikovno ikono in vrne `unmount()`
- Poimenovani izvoz `i18nOpen(pop_dom, code_li, onPick, onClose)` neposredno prikaže okno za izbiro jezika in vrne funkcijo za zaprtje. Na primer `const close = i18nOpen(document.body, ['zh', 'en'], onPick)`.
