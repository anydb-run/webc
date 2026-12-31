# Upravte jediný riadok textu priamo na mieste

Vhodné pre krátke texty, ako sú používateľské mená či prezývky. Kliknutím na ceruzku alebo dvojitým kliknutím na aktuálnu hodnotu sa riadok nahradí vstupným poľom a pôvodný text sa označí. Stlačením Enter alebo kliknutím na zaškrtnutie uložíte, zatiaľ čo stlačením Esc alebo kliknutím na krížik zrušíte. Po strate zamerania zostane návrh zachovaný.

```js
const [init, start, unmount] = InlineEdit(dom, 'Mira', rename, onSaved, 'nickname')
init('používateľské meno', 'Toto používateľské meno je už zadané')
```

- `rename(value)` prijme text bez úvodných a koncových medzier. Úspešné uloženie vráti `1`, zamietnutie `0` a sieťová chyba okamžite vyvolá výnimku. Podporuje asynchrónne vrátenie hodnoty.
- Prázdny obsah nemožno odoslať. Ak sa obsah nezmenil, vstup sa okamžite zbalí. V prípade neúspešného uloženia zostane zadaný text zachovaný a po úprave ho možno odoslať znova. Voliteľná funkcia `onSaved(value)` sa zavolá iba vtedy, keď sa zmena skutočne úspešne uloží.
- Posledný parameter predstavuje natívny atribút `autocomplete` vstupného poľa, pričom predvolená hodnota je `off`.
- `init(title, invalid?)` aktualizuje štítok a hlásenie o zamietnutí. Pri prepnutí jazyka ho možno zavolať znova a aktuálne zadaný obsah zostane nezmenený.
- Externé tlačidlo môže zavolať `start()` na spustenie úprav. Pred opustením stránky zavolajte `unmount()`.

Pri spoločnom odosielaní viacerých vstupných polí možno pomocou `editForm` z komponentu [EditRow](https://webc.site/zh/ui/EditRow) namontovať formulár na samostatnej stránke.
