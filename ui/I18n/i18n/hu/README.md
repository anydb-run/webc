# Többnyelvű váltógomb és virtuális görgetéses kiválasztási pop-up ablak

Integrálja az `@i18n.site/lang` nyelvjegyzéket, és a `Box` valamint a `Scroll` segítségével frissítés nélküli nyelvváltási élményt kínál.

A gombra kattintva először megjelenik a `Load`, majd betöltődik a nyelvjegyzék és a görgetőkomponens. A várakozás alatt bezárható, betöltési hiba esetén pedig az előugró ablakban újra megpróbálható.

## Bekapcsolási tudnivalók

A testreszabott alkalmazás belépési pontja először a `ui/$i18n/_.js` fájlból importálja és meghívja az `init(lang_li, from_lang, initial)` függvényt. Az `I18n(dom)` alapértelmezés szerint a futásidőbeli nyelvjegyzéket használja. A `code_li` megadásával korlátozható a tartomány. Kiválasztáskor a komponens először a `setLang(code)` függvényt hívja meg, majd végrehajtja az opcionális `onPick(code)` függvényt; ide illik a cím frissítése is.

## Használati példa

```js
const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Interfészleírás

- Alapértelmezés szerint exportálja az `I18n(dom, code_li, pop_dom, onPick)` függvényt: csatolja a nyelvi ikon gombját, és visszaadja az `unmount()` függvényt
- A névvel exportált `i18nOpen(pop_dom, code_li, onPick, onClose)` függvény közvetlenül megnyitja a nyelvválasztó ablakot, és egy bezáró függvényt ad vissza. Példa: `const close = i18nOpen(document.body, ['zh', 'en'], onPick)`.
