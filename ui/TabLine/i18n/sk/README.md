# Panel s kartami označenými krátkymi podčiarkovníkmi

Spustite `webc add TabLine`. Je vhodný na prepínanie medzi viacerými zobrazeniami v rovnakej oblasti, napríklad „Nedávno čítané" a „Moje obľúbené". Aktívna karta sa vyznačuje tmavým textom a krátkym podčiarkovníkom. Ak potrebujete vlastný panel s obsahom alebo chcete ukladať výber, použite [Tab](https://webc.site/zh/ui/Tab).

```js
import TabLine from './ui/TabLine/_.js'

const [init, setVal, unmount] = TabLine(host, ['recent', 'saved'], 'recent', showList)
init('Záznamy o čítaní', ['Nedávno čítané', 'Moje obľúbené'])
```

- `TabLine(dom, value_li, active_val, onChange)` postupne namontuje karty; hodnoty môžu byť číselné alebo reťazcové. Počiatočný obsah vykreslí samotná stránka.
- `init(title, label_li)` naraz nastaví názov panela kariet z hľadiska prístupnosti a text jednotlivých položiek. Pri zmene jazyka ho treba zavolať znova, pričom sa zachovajú vybraná položka a zameranie.
- Karty sa prepínajú kliknutím alebo klávesami so šípkami doľava a doprava; klávesy `Home` a `End` presúvajú výber na prvú, respektíve poslednú kartu. Pri zmene vybranej hodnoty sa zavolá `onChange(value, keyboard)`, pričom nie je potrebné vrátiť žiadnu hodnotu. Parameter `keyboard` označuje, že k prepnutiu došlo pomocou klávesov so šípkami alebo klávesov `Home`/`End`, čo je užitočné pri obnovení zamerania po prestavbe formulára.
- `setVal('saved')` vykoná aktívne prepnutie; `setVal('saved', false)` synchronizuje iba stav výberu. Pred opustením stránky zavolajte `unmount()`.

[Auth](https://webc.site/zh/ui/Auth) kombinuje túto komponentu s [DropChoice](https://webc.site/zh/ui/DropChoice). Heslo pre mobilné zariadenie a prihlásenie prostredníctvom SMS zdieľajú jednu kartu, pričom rozbaľovacia ponuka označuje aktuálny spôsob prihlásenia.
