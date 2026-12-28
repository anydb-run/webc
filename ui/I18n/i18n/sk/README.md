# Tlačidlo na prepínanie jazykov a vyskakovacie okno na výber pri virtuálnom posúvaní

Integrujte zoznam jazykov `@i18n.site/lang` a spolu s komponentami `Box` a `Scroll` zabezpečte prepínanie jazyka bez načítavania stránky.

Po kliknutí na tlačidlo sa najprv zobrazí `Load` a následne sa načíta zoznam jazykov a posuvná komponenta. Počas čakania možno okno zavrieť; pri zlyhaní načítania možno v okne skúsiť znova.

## Kľúčové body integrácie

Vstupný bod vlastnej aplikácie najprv importuje a zavolá `init(lang_li, from_lang, initial)` zo `ui/$i18n/_.js`. `I18n(dom)` predvolene používa zoznam jazykov v čase spustenia. Určením `code_li` možno obmedziť rozsah. Po výbere komponenta najprv zavolá `setLang(code)` a potom vykoná voliteľnú funkciu `onPick(code)`, čo umožňuje aktualizovať adresu práve v tomto mieste.

## Príklad použitia

```js
const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Popis rozhrania

- Predvolene exportuje `I18n(dom, code_li, pop_dom, onPick)`: pripojí tlačidlo s jazykovou ikonou a vráti `unmount()`
- Názvovo exportovaná funkcia `i18nOpen(pop_dom, code_li, onPick, onClose)` priamo zobrazí okno na výber jazyka a vráti funkciu na jeho zatvorenie. Napríklad `const close = i18nOpen(document.body, ['zh', 'en'], onPick)`.
