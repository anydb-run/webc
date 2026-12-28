# Rövid aláhúzásos fülpanel

Futtassa a `webc add TabLine` parancsot. Több nézet közötti váltásra alkalmas ugyanazon a területen, például a „Legutóbb olvasottak" és a „Kedvenceim" között. Az aktuális fület sötét szöveggel és rövid aláhúzással jelöli. Ha önálló tartalmi panelre vagy a kiválasztás mentésére van szükség, használja a [Tab](https://webc.site/zh/ui/Tab) komponenst.

```js
import TabLine from './ui/TabLine/_.js'

const [init, setVal, unmount] = TabLine(host, ['recent', 'saved'], 'recent', showList)
init('Olvasási előzmények', ['Legutóbb olvasottak', 'Kedvenceim'])
```

- A `TabLine(dom, value_li, active_val, onChange)` sorrendben rögzíti a füleket; az értékek számok vagy karakterláncok lehetnek. Az oldal maga rendereli az első tartalmat.
- A `init(title, label_li)` egyetlen hívással beállítja a fülpanel hozzáférhetőségi nevét és az egyes elemek szövegét. Nyelv váltásakor ismét hívandó, miközben megőrzi a kijelölt elemet és a fókuszt.
- Kattintással vagy a bal/jobb nyílbillentyűkkel válthat füleket; a `Home` és `End` billentyűkkel az első, illetve az utolsó elemre léphet. A kijelölt érték változásakor az `onChange(value, keyboard)` hívódik meg; nem kell visszatérési értéket adnia. A `keyboard` azt jelzi, hogy váltás nyílbillentyűvel vagy a kezdő/záró billentyűvel történt, ami alkalmas a űrlap újrakészítése utáni fókuszvisszaállításra.
- A `setVal('saved')` aktívan vált, a `setVal('saved', false)` csak a kijelölés állapotát szinkronizálja. Az oldal elhagyásakor hívja meg az `unmount()` függvényt.

A [Auth](https://webc.site/zh/ui/Auth) ezt a komponenst a [DropChoice](https://webc.site/zh/ui/DropChoice)-val kapcsolja össze. A mobilos jelszavas és SMS-ös bejelentkezés ugyanazt a fület használja, a legördülő menü pedig megjelöli az aktuális bejelentkezési módot.
