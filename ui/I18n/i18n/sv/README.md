# Flerspråkig växlingsknapp och popup för val i virtuell rullning

Integrera språklistan från `@i18n.site/lang` och kombinera den med `Box` och `Scroll` för en språkbytesupplevelse utan sidfornyelse.

När du klickar på knappen visas först `Load`, därefter laddas språklistan och rullningskomponenten. Under väntetiden kan fönstret stängas, och vid misslyckad laddning kan man försöka igen i popup-fönstret.

## Integration – viktiga punkter

Anpassade applikationsingångar ska först importera från `ui/$i18n/_.js` och anropa `init(lang_li, from_lang, initial)`. `I18n(dom)` använder som standard språklistan vid körning. Genom att ange `code_li` kan omfånget begränsas. Vid val anropar komponenten först `setLang(code)` och därefter den valfria `onPick(code)`, vilket passar för att uppdatera adressen här.

## Användningsexempel

```js
const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Gränssnittsbeskrivning

- Standardexporterar `I18n(dom, code_li, pop_dom, onPick)`: monterar språkikonsknappen och returnerar `unmount()`
- Den namngivna exporten `i18nOpen(pop_dom, code_li, onPick, onClose)` öppnar direkt språkvalsfönstret och returnerar en stängningsfunktion. Till exempel `const close = i18nOpen(document.body, ['zh', 'en'], onPick)`.
