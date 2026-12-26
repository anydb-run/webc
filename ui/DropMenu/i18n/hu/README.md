# Legördülő műveletmenü

A háromszög gombbal bonthatók ki a műveletek. A menü a böngésző legfelső rétegében jelenik meg, és felugró ablakban vagy görgetett listában helyezhető el. A menü külső részének kattintásakor vagy a görgetett lista görgetésekor automatikusan bezárul.

```js
const [init, unmount] = DropMenu(dom, [[rename], [duplicate]], 'BtnC')
init('További műveletek', ['Átnevezés', 'Másolat létrehozása'])
```

- A `DropMenu` szöveges műveletekhez alkalmas. Az egyetlen elem ikonja és szövege közösen van középre igazítva. A több elemes menü szélességét a leghosszabb sor határozza meg, a szöveg pedig balra van igazítva.
- Minden menüpont `[visszahívás, ikonstílus-osztálynév?]` formátumú. Osztálynév megadásakor az ikon a `.osztálynév > .Ico` segítségével állítható be.
- A harmadik paraméter a kiváltó gomb stílusosztályának neve. A `DropMenu` alapértelmezés szerint a `BtnIco` osztályt használja.
- A nyelv váltásához hívja meg az `init(menü neve, menüpontok szöveglistája)` függvényt az `$i18n` visszahívásban. A gomb és a menü ugyanazt a hozzáférhetőségi nevet használja, és a kurzor feletti megjelenítésnél buborék nem jelenik meg.
- A felfelé és lefelé mutató nyílgombokkal megnyitható a menü vagy mozgatható a fókuszpont; az Enter gombbal végrehajtható a művelet, az Esc gombbal pedig bezárható a menü, és a fókusz a kiváltó gombra tér vissza.
- A komponens és az eseménykezelők eltávolításához hívja meg az `unmount()` függvényt.

## Bekapcsolási tudnivalók

Először adja meg az egyes elemek kattintási visszahívását, majd az `init(trigger, label_li)` függvénnyel állítsa be ugyanabban a sorrendben a gomb és a menüpontok neveit. Nyelv váltásakor elegendő a címkéket újra beállítani. Az eltávolításkor hívja meg az `unmount()` függvényt.

## Paraméterek és exportok

- Az alapértelmezett export a `DropMenu(dom, item_li, cls = 'BtnIco')` függvény, amely `[init, unmount]` értéket ad vissza. Minden elem `[pick, iconClass?]` formátumú, a `cls` pedig a kiváltó gomb stílusosztályának neve.
- Név szerinti exportként elérhető a `dropMount(dom, item_li, cls, panel_cls = '', fit, nextRow)` függvény, amely `[init, buttons, unmount]` értéket ad vissza. A `panel_cls` osztálynevet ad hozzá a panelhez, a `fit(menu, width, height)` függvény állítja be a felugró panel elrendezését, a `nextRow(buttons, index, delta)` függvény pedig kezeli a több soros rácsban történő iránybillentyűs navigációt.
- `dropBind(dom, item_li, cls, panel_cls, onPick?, fit?, nextRow?)` egy már létrehozott menüpont-csomópontot fogad, és `[init, unmount]` értéket ad vissza. A kiválasztás után először elrejti a menüt, majd meghívja az `onPick(index)` függvényt, miközben megőrzi a hivatkozás natív továbblépését. Külső hivatkozásos menüknél közvetlenül használható a [LinkMenu](https://webc.site/zh/ui/LinkMenu).

Az ikonpanelhez a [DropGrid](https://webc.site/zh/ui/DropGrid), az automatikusan összecsukható gombokhoz a [DropBar](https://webc.site/zh/ui/DropBar), az aktuális elem megjelöléséhez pedig a [DropChoice](https://webc.site/zh/ui/DropChoice) használható.
