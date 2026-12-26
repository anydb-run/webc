# Rozbalovací seznam pro výběr země nebo oblasti s možností vyhledávání

Rozbalte seznam a vyberte přímo, nebo zadejte název v aktuálním jazyce, anglický název, dvouciferný kód oblasti nebo telefonní předvolbu pro filtrování. K potvrzení použijte směrové klávesy a Enter, Esc pro zrušení. Vstupní pole zobrazuje lokalizovaný název, zpětné volání vrací stabilní dvouciferný kód oblasti.

```js
const country = SelectCountry(form)
```

```js
const country = SelectCountry(form, onChange, 'CA')
country.setVal('JP')
```

- `SelectCountry(dom, onChange?, value?)` výchozí hodnotu oblasti odhaduje podle jazyka aktuálního rozhraní. Při změně jazyka se zachovává vybraná možnost i právě zadaný text pro vyhledávání.
- `input` je nativní vstupní pole. `getVal()` vrací potvrzený kód oblasti. `isEditing()` udává, zda právě probíhá vyhledávání.
- `setVal(code, notify = false)` aktualizuje výběr, přičemž výchozí nastavení nevyvolává zpětné volání. `unmount()` čistí uzly, posluchače i odběr změn jazyka.
- Výběr využívá klávesové ovládání a virtuální posuvník z [SelectSearch](https://webc.site/zh/ui/SelectSearch). Spolu s [InputPhone](https://webc.site/zh/ui/InputPhone) sdílí data z [country](https://webc.site/zh/ui/country). Každá oblast se zobrazí pouze jednou; oblasti se stejnou předvolbou lze vybírat samostatně.
