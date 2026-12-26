# Panel karet s krátkými podtržítky

Spusťte `webc add TabLine`. Vhodné pro přepínání mezi několika zobrazeními ve stejné oblasti, například „Nedávno čtené“ a „Moje oblíbené“. Aktuální karta je vyznačena tmavým textem a krátkým podtržítkem. Pokud potřebujete vlastní panel s obsahem nebo uložení výběru, použijte [Tab](https://webc.site/zh/ui/Tab).

```js
import TabLine from './ui/TabLine/_.js'

const [init, setVal, unmount] = TabLine(host, ['recent', 'saved'], 'recent', showList)
init('Historie čtení', ['Nedávno čtené', 'Moje oblíbené'])
```

- `TabLine(dom, value_li, active_val, onChange)` postupně namontuje karty; hodnoty mohou být číselné nebo řetězcové. Počáteční obsah vykreslí stránka sama.
- `init(title, label_li)` najednou nastaví přístupný název panelu karet i texty jednotlivých karet. Při změně jazyka funkci znovu zavolejte; vybraná karta i zaměření se zachovají.
- Karty lze přepínat kliknutím nebo klávesami doleva a doprava; `Home` a `End` přesunou na první nebo poslední kartu. Při změně vybrané hodnoty se zavolá `onChange(value, keyboard)`, není třeba nic vracet. Parametr `keyboard` označuje přepnutí pomocí kláves směru nebo kláves `Home`/`End`, což je užitečné při obnovování zaměření po přestavbě formuláře.
- `setVal('saved')` provede aktivní přepnutí; `setVal('saved', false)` synchronizuje pouze stav výběru. Před opuštěním stránky zavolejte `unmount()`.

[Auth](https://webc.site/zh/ui/Auth) kombinuje tuto komponentu s [DropChoice](https://webc.site/zh/ui/DropChoice). Přihlášení pomocí hesla a SMS pro mobilní zařízení sdílejí jednu kartu a rozevírací nabídka označuje aktuální způsob.
