# Editace jednořádkového textu na místě

Vhodné pro krátké texty, jako jsou uživatelská jména či přezdívky. Kliknutím na tužku nebo dvojitým kliknutím na aktuální hodnotu se řádek nahradí vstupním polem a původní text se zvýrazní. Stisknutím Enter nebo kliknutím na zaškrtnutí se uloží, stisknutím Esc nebo kliknutím na křížek se zruší. Odebráním zaměření se návrh zachová.

```js
const [init, start, unmount] = InlineEdit(dom, 'Mira', rename, onSaved, 'nickname')
init('Uživatelské jméno', 'Toto uživatelské jméno je již obsazeno')
```

- `rename(value)` přijme text očištěný od bílých znaků na začátku i konci. Úspěšné uložení vrátí `1`, zamítnutí `0`, síťová chyba vyvolá výjimku. Podporováno je asynchronní vrácení.
- Prázdný obsah nelze odeslat. Pokud se obsah nezmění, vstup se rovnou sbalí. Při neúspěšném uložení zůstane zadaný text zachován a po opravě lze pokus zopakovat. Volitelná funkce `onSaved(value)` se zavolá pouze tehdy, když skutečná změna proběhne úspěšně.
- Poslední parametr určuje hodnotu `autocomplete` nativního vstupního pole; výchozí hodnota je `off`.
- `init(title, invalid?)` aktualizuje štítek a zprávu o zamítnutí. Při přepnutí jazyka lze funkci zavolat znovu, přičemž aktuální vstup zůstává beze změny.
- Externí tlačítko může zavolat `start()` pro zahájení editace. Před opuštěním stránky zavolejte `unmount()`.

Při hromadném odesílání více vstupních polí lze pomocí `editForm` z komponenty [EditRow](https://webc.site/zh/ui/EditRow) připojit formulář na samostatné stránce.
