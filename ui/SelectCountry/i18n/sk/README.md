# Hľadáteľný výberový rámec krajiny alebo regiónu

Rozbaľte zoznam a vyberte možnosť priamo alebo zadajte názov v aktuálnom jazyku, anglický názov, dvojmiestny kód regiónu alebo telefónnu predvoľbu na filtrovanie. Na potvrdenie použite smerové klávesy a Enter, na zrušenie kláves Esc. Vstupné pole zobrazuje lokalizovaný názov, spätné volanie vracia stabilný dvojmiestny kód regiónu.

```js
const country = SelectCountry(form)
```

```js
const country = SelectCountry(form, onChange, 'CA')
country.setVal('JP')
```

- `SelectCountry(dom, onChange?, value?)` predvolene odvodí počiatočný región podľa jazyka aktuálneho rozhrania. Pri zmene jazyka sa zachovajú vybrané možnosti aj zadaný vyhľadávaný výraz.
- `input` je natívne vstupné pole. `getVal()` vracia potvrdený kód regiónu. `isEditing()` označuje, či prebieha vyhľadávanie.
- `setVal(code, notify = false)` aktualizuje výber a predvolene nespúšťa spätné volanie. `unmount()` vyčistí uzol, odpočúvania a predplatné na zmeny jazyka.
- Výberový prvok opätovne využíva klávesovú interakciu a virtuálne posúvanie z [SelectSearch](https://webc.site/zh/ui/SelectSearch). S [InputPhone](https://webc.site/zh/ui/InputPhone) zdieľa údaje [country](https://webc.site/zh/ui/country). Každý región sa zobrazí iba raz, regióny s rovnakou predvoľbou možno vyberať samostatne.
