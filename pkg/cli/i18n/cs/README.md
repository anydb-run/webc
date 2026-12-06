# @webc.site/cli

`webc` – příkazový nástroj pro generování kostry komponent, odlažování s teplým překlopením, dvoustupňové sestavování samostatných Web komponent, stahování a instalaci komponent bez npm závislostí, překladový a kompilační proces více jazyků a produkční balení pro Web i Lynx.

Každý podpříkaz je exportován také jako modul podle cesty a lze ho programově volat ve skriptech Node nebo Bun.

## Instalace

Instalace globálního příkazového nástroje (vyžaduje předchozí instalaci [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Použití

Vytvoření a náhled jedné komponenty nebo celé výukové prezentace:

```sh
# Vygeneruje komponentu, styl, slovníkové položky a šablonu náhledu do ui/Alert
webc new Alert

# Spustí vývojový server celé knihovny prezentací
webc dev

# Spustí ladicí server jedné komponenty včetně Lynx bundle služby a desktop kontejneru
webc dev Copy --lynx --desktop
```

Dvoustupňové sestavení samostatných komponent bez npm závislostí a jejich stažení do cílového adresáře:

```sh
# Krok 1: Sestaví adresář ui/ do čitelných, relativních cest a stahovatelných komponent bez npm závislostí (dist/dl)
webc dl

# Krok 2: Z adresáře dist/dl vygeneruje komprimované artefakty pro publikaci na CDN/npm s podporou importu přes online URL (dist/pub)
webc pub

# Stáhne Copy a její závislé komponenty ze výchozího npm CDN do src/ui (bez změny package.json)
webc add Copy

# Stáhne pouze zadané jazyky a umožňuje přizpůsobit zdroj nebo výstupní adresář
webc add I18n --lang zh,en -o public/ui --from https://example.com/c/Copy.js
```

Překlad a sestavení celého webu nebo aplikace pro obě platformy:

```sh
# Ověří syntaxi .nt a provede inkrementální překlad přes @i18n.site/sdk
webc tran

# Sestaví pouze jazykové balíčky pro obě platformy do dist/i18n
webc i18n --target all

# Sestaví jazykové balíčky a vygeneruje produkční artefakty pro Web i Lynx
webc build --target all

# Vytvoří samostatnou prezentaci (synchronously exportuje /c/ online balíček komponent), volitelně spustí i lokální preview službu
webc site --preview
```

## Parametry příkazového řádku

### `new <name>`

Vygeneruje kostru čistě funkcionální komponenty do zadaného adresáře komponent.

- `<name>`: Povinný poziční parametr – název komponenty
- `--ui-dir`: Kořenový adresář knihovny komponent, výchozí `ui`
- `--from`: Kód zdrojového jazyka, výchozí `zh`

### `dev [comp]`

Spustí vývojový server jedné komponenty nebo celé výukové prezentace.

- `[comp]`: Volitelný název komponenty; při vynechání se spustí služba celého webu
- `--ui-dir`: Kořenový adresář knihovny komponent, výchozí `ui`
- `--from`: Kód zdrojového jazyka, výchozí `zh`
- `--port`: Port pro Web odlažování, výchozí `3000` (služba Lynx používá `port + 1`)
- `--host`: Adresa hostitele naslouchání, výchozí `127.0.0.1`
- `--lynx`: Spustí zároveň Lynx kompilační vývojový server a kanál automatického obnovení `/_webc_reload`, výchozí `false`
- `--desktop`: Zapne Lynx odlažování a spustí desktop ladicí host `desktop/lynxtron`, výchozí `false`

### `dl`

Sestavení prvního kroku: Sestaví adresář komponent do čitelného, samostatného ESM adresáře bez npm závislostí (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, sdílený runtime `_/` a `manifest.json`).

- `--ui-dir`: Kořenový adresář knihovny komponent, výchozí `ui`
- `--from`: Kód zdrojového jazyka, výchozí `zh`
- `--out`: Výstupní adresář, výchozí `dist/dl`
- `--tran`: Před sestavením spustí inkrementální překlad `tran`, výchozí `false`

### `pub`

Sestavení druhého kroku: Čte pouze výstupní adresář `dl` a vygeneruje dvouvýstupní publikovatelný balíček s komprimovaným `<Comp>.js` v kořenovém adresáři (inlinované CSS, deduplikované rozdělení `svg/<hash>.js`, adresář jedné komponenty `i18n/<Comp>/<lang>.js`) a podadresářem `dl/`.

- `--dl`: Adresář výsledku sestavení prvního kroku, výchozí `dist/dl`
- `--out`: Výstupní adresář publikovaného balíčku, výchozí `dist/pub`
- `--name`: Název balíčku v generovaném `package.json`, výchozí `@webc.site/ui`
- `--ver`: Určuje číslo verze balíčku; při vynechání se přečte z `package.json` aktuálního pracovního adresáře nebo se použije `0.1.0`

### `add <comp..>`

Stáhne komponenty bez npm a přenosné závislosti z artefaktů `dl` prvního kroku do cílového adresáře, nemění hostitelský `package.json` a v výstupním adresáři spravuje `cache.csv` pro ochranu souborů upravených místně (při zjištění místních úprav se výchozí chování vynechá, nepřepíše).

- `<comp..>`: Povinný poziční parametr, podporuje název komponenty (`Copy`), omezený název balíčku (`@scope/pkg@ver/Comp`) nebo online URL
- `--from`: Zdroj komponent, podporuje název npm balíčku, lokální adresář nebo vzdálenou HTTP adresu, výchozí `@webc.site/ui`
- `-o, --out`: Cílový zapisovací adresář, výchozí `src/ui`
- `--lang`: Seznam kódů jazyků ke stažení (zdrojový jazyk náhrady se vždy zachovává; při vynechání se stáhne všechny dostupné jazyky)
- `--force`: Nutně přepíše místně upravené soubory, výchozí `false`

### `site`

Vytvoří publikovatelnou statickou prezentaci komponent, v každém jazyce vyvede JSON seznam komponent a dokumentaci v Markdown a v `/c/` připojí samostatný publikovatelný balíček (včetně `/c/dl/`).

- `--ui-dir`: Kořenový adresář knihovny komponent, výchozí `ui`
- `--site-dir`: Adresář zdrojového kódu prezentace, výchozí `site`
- `--from`: Kód zdrojového jazyka, výchozí `zh`
- `--out`: Výstupní adresář, výchozí `dist/site`
- `--suffix`: Sufix názvu souboru jazykového balíčku dle obsahového hash, výchozí `.js`
- `--s3`: Nahraje produkční jazykové balíčky přes [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) do objektového úložiště, výchozí `false`
- `--tran`: Před sestavením spustí inkrementální překlad `tran`, výchozí `false`
- `--preview`: Po sestavení spustí lokální HTTP preview službu (včetně SPA fallback), výchozí `false`
- `--port`: Port lokální preview, výchozí `4173`
- `--host`: Adresa hostitele lokální preview, výchozí `127.0.0.1`

### `i18n`

Prohledá všechny slovníkové položky komponent v adresáři a sestaví jazykové balíčky – ve vývojovém režimu modulově podle komponenty, v produkčním režimu agregované dle obsahového hash.

- `--dir`: Pole adresářů pro prohledání, výchozí `['ui']`
- `--from`: Kód zdrojového jazyka náhrady, výchozí `zh`
- `--target`: Cíl kompilace, podporuje `web`, `lynx` nebo `all`, výchozí `web`
- `--mode`: Režim kompilace, podporuje `prod` a `dev`, výchozí `prod`
- `--suffix`: Sufix názvu souboru produkčního balíčku, při nastavení prázdného řetězce se vyvede holý hash název, výchozí `.js`
- `--out`: Lokální výstupní adresář, výchozí `dist/i18n`
- `--s3`: Nahraje produkční jazykové balíčky do objektového úložiště a vracený odkaz zapíše do `lang_map`, výchozí `false`
- `--tran`: Před kompilací zavolá `tran` pro překlad slovních položek, výchozí `false`
- `--include-demo`: Zahrnutí slovních položek z adresáře `demo`, výchozí `false`

### `tran`

Nejprve ověří syntaxi jednoúrovňového `.nt` a interpolační proměnné pomocí [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile), poté zavolá [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) pro překlad slovních položek a dokumentace.

- `--dir`: Pole adresářů pro překlad; při vyprazdění a existenci `i18n.nt` se provede podle pravidel konfiguračního souboru
- `-c, --conf`: Určuje cestu ke konfiguračnímu souboru úlohy
- `--from`: Kód zdrojového jazyka, výchozí `zh`
- `-t, --to`: Určuje pole kódů cílových jazyků, podporuje oddělení čárkou nebo opakované předání parametrů
- `--api-conf`: Cesta ke konfiguračnímu souboru rozhraní modelu (výchozí: čte `I18N_API_CONF` nebo systémový konfigurační adresář `i18n.site/api.nt`)
- `-j, --jobs`: Globální horní limit souběžnosti překladu
- `--theirs`: Při existenci Git konfliktových značek upřednostňuje stranu sloučení, výchozí `false`
- `--purge`: Vymaže mezipaměť překladů v cílovém adresáři a ukončí, bez vyžádání přkladového rozhraní, výchozí `false`
- `--check`: Před překladem provede ověření struktury `.nt`, lze přeskočit pomocí `--no-check`, výchozí `true`
- `--plain`: Donutia na výpis pokroku překladu po jednotlivých řádcích. Ve výchozím nastavení se ukazatel průběhu automaticky obnovuje v terminálu. Výchozí hodnota: `false`
- `--quiet`: vypne výstup průběhu překladu v reálném čase, výchozí hodnota `false`
- `--retry`：Počet kol automatického doplňování překladu při selhání některých souborů, výchozí `1`

### `build`

Provede kompilaci produkčních jazykových balíčků, nahrazení abstraktní syntaktické stromu `$i18n` a dvouboké sestavení přes Rsbuild.

- `--entry`: Cesta k vstupnímu souboru; při vynechání se automaticky vyhledá `demo/_.js` nebo `_.js` pod první komponentou
- `--dir`: Pole adresářů pro prohledání slovních položek, výchozí `['ui']`
- `--from`: Kód zdrojového jazyka, výchozí `zh`
- `--target`: Cíl sestavení, podporuje `web`, `lynx` nebo `all`, výchozí `web`
- `--suffix`: Sufix produkčního jazykového balíčku, výchozí `.js`
- `--out`: Kořenový výstupní adresář, výchozí `dist`
- `--s3`: Nahraje jazykové balíčky do objektového úložiště a online URL vstříkne do vstupní konfigurace, výchozí `false`
- `--tran`: Před sestavením automaticky spustí `tran`, výchozí `false`
- `--desktop`: Současně sestaví Lynx artefakty a zkopíruje `main.lynx.bundle` do `desktop/lynxtron`, výchozí `false`

## Konfigurační soubory

### Konfigurace přkladové úlohy `i18n.nt`

Při spuštění `webc tran` bez zadání `--dir` se v pracovním adresáři vyhledá `i18n.nt`:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: Cesta nebo wildcard vzor adresáře `i18n` k prohledání
- `from`: Kód zdrojového jazyka
- `to`: Seznam kódů cílových jazyků; při vynechání se překládá do všech podporovaných jazyků

Konfigurace rozhraní modelu `api.nt`, slovník pojmů `i18n.term.nt` a mechanismus mezipaměti překladu jsou jednotně spravovány přes [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

### Proměnné prostředí pro nahrávání do objektového úložiště

Při zapnutí `--s3` se jazykové balíčky nahrají přes [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) dle obsahového hash; pomocí `--suffix` se určí, zda se zapisuje objekt s příponou nebo bez přípony.
