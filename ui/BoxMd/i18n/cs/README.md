# Čtení Markdownu ve vyskakovacím okně

Spusťte `webc add BoxMd` pro zobrazení uživatelských podmínek, dokumentace nápovědy a informačních stránek. Při volání předávejte adresu souboru Markdown.

```js
import BoxMd from './ui/BoxMd/_.js'

await BoxMd('/legal/$LANG/terms.md')
```

`BoxMd(url, dom?)` znovu využívá [Box](https://webc.site/zh/ui/Box) a [Md](https://webc.site/zh/ui/Md). Výchozí umístění je kořenový uzel stránky; po zavření se obnoví původní fokus a `await BoxMd(url)` vrátí `false`. Vyskakovací okno slouží pouze ke čtení a jeho zavření neodešle záznam souhlasu.

- Komponenta používá požadavek `GET` na adresu dokumentu; při úspěšné odpovědi serveru se přímo vrátí text Markdownu. Komponenta načte tělo pomocí `Response.text()`; při síťové chybě nebo odpovědi mimo rozsah 2xx se zobrazí tlačítko pro opakování.
- `$LANG` v adrese se nahradí aktuálním jazykem, např. `/legal/zh/terms.md`. Při změně jazyka ve vyskakovacím okně se obsah znovu načte a dříve přerušený požadavek se zruší.
- První nadpis první úrovně v dokumentu se zobrazí nad tělem textu. Relativní odkazy a obrázky se vyhodnocují vzhledem ke kořenovému adresáři dokumentu.
- Vyskakovací okno zabírá maximálně 76 % výšky okna zobrazení a posouvatelná oblast textu maximálně 68 %. Krátké dokumenty se přizpůsobí obsahu; dlouhé dokumenty se posouvají pomocí virtuálního posuvníku [Scroll](https://webc.site/zh/ui/Scroll), který podporuje přetahování, kolečko myši i dotykové ovládání.
- Při otevření vyskakovacího okna se okamžitě zobrazí [Load](https://webc.site/zh/ui/Load), současně se vyžádá dokument a podle potřeby se načtou komponenty pro vykreslení i posouvání. Při selhání načítání lze operaci zopakovat. Stisknutí `Esc` zavře pouze nejvrchnější úroveň vyskakovacího okna. Pro ruční zavření použijte jmenovaný export `mdDialog(url, dom?)`, který vrátí `[result, close]`. Zavření provedete voláním `close()`, čekání na ukončení okna pomocí `await result`.
