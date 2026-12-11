# @webc.site/cli

`webc` je príkazový nástroj, zodpovedný za generovanie kostry komponentov, ladenie s teplým obnovením, dvojstupňové budovanie nezávislých webových komponentov, stiahnutie a inštaláciu komponentov bez npm, viacjazyčný preklad a kompiláciu aj budovanie statickej výstavníckej stránky.

Jednotlivé podpríkazy sa zároveň exportujú ako moduly podľa cesty a možno ich programovo volať v skriptoch Node alebo Bun.

## Inštalácia

Inštalácia globálneho nástroja príkazového riadka (najprv je potrebné nainštalovať [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Použitie

Vytvorenie a náhľad jedného komponentu alebo kompletného prezentačného webu:

```sh
# Vygeneruje komponent, štýl, prekladové položky a demonstračnú šablónu pod ui/Alert
webc new Alert

# Spustenie vývojového servera prezentačného webu celej knižnice
webc dev

# Spustenie ladiaceho servera pre jeden komponent
webc dev Copy
```

Dvojkrokové zostavenie samostatného komponentu bez závislostí npm a jeho stiahnutie do cieľového priečinka:

```sh
# Prvý krok: kompilácia ui/ na stiahnuteľný komponent s čitateľným obsahom, relatívnymi cestami a bez závislostí npm (dist/dl)
webc dl

# Druhý krok: z dist/dl vygenerovanie komprimovaných výstupov určených na zverejnenie na CDN/npm a výstupov umožňujúcich online import cez URL (dist/pub)
webc pub

# Stiahnutie Copy a jeho závislých komponentov z predvoleného CDN npm do src/ui (bez zmeny package.json)
webc add Copy

# Podľa potreby stiahnutie iba určeného jazyka a prispôsobenie zdroja alebo výstupného priečinka
webc add I18n --lang zh,en -o public/ui --src https://example.com/c/Copy.js
```

Preklad a budovanie výstavníckej stránky alebo jazykového balíka:

```sh
# Overenie syntaxe .nt a vykonanie inkrementálneho prekladu prostredníctvom @i18n.site/sdk
webc tran

# Kompilácia jazykových balíkov iba do dist/i18n
webc i18n

# Buduje nezávislú výstavnícku stránku (súbežne exportuje /c/ online balík komponentov a démonstratívny jazykový balík s lenivým načítaním podľa komponentu), podporuje spustenie lokálneho preview
webc site --preview
```

## Parametre príkazového riadka

### `new <name>`

Vygeneruje kosteru čistých funkčných komponentov v zadanom priečinku komponentu, súčasne vytvorí `i18n/<from>/README.md`, `i18n/<from>/_.nt`, `demo/_.js`, `demo/_.styl` a `demo/i18n/<from>/_.nt`.

- `<name>`: povinný pozičný parameter, názov komponentu
- `--ui-dir`: koreňový priečinok knižnice komponentov, predvolene `ui`
- `--from`: kód zdrojového jazyka, predvolene `zh`

### `dev [comp]`

Spustí izolované ladenie jednotlivého komponentu alebo vývojový server výstavníckej stránky.

- `[comp]`：Voliteľný názov komponentu; ak sa vynechá, spustí sa služba zobrazovania celého webu
- --ui-dir：koreň adresára knižnice komponentov, predvolene `ui`
- `--site-dir`: adresár zdrojového kódu prezentačnej stránky, predvolene `site`
- `--conf, -c`: cesta k konfiguračnému súboru stránky, predvolene číta `<site-dir>/site.nt`
- --from：kód zdrojového jazyka, predvolene `zh`
- `--ext`: prepíše rozšírenie routy stránky
- `--port`: Port na ladenie webu, predvolená hodnota `3000`
- `--host`: adresa hostiteľa, na ktorej sa počúva, predvolene `127.0.0.1`

### `dl`

Prvý krok – zostavenie: skompilovať adresár komponentov do samostatného adresára ESM, ktorý je čitateľný a nevyžaduje žiadne závislosti npm (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, zdieľaný runtime `_/` a `manifest.json`).

- `--ui-dir`：koreň adresára knižnice komponentov, predvolene `ui`
- `--from`: kód zdrojového jazyka, predvolene `zh`
- `--out`: výstupný adresár, predvolene `dist/dl`
- `--tran`: pred zostavením vykonať inkrementálny preklad pomocou `tran`, predvolene `false`

### `pub`

Druhý krok – zostavenie: prečíta sa iba výstupný adresár `dl` a vytvorí sa dvojitý publikačný balík s koreňovým adresárom obsahujúcim komprimovaný `<Comp>.js` (s vloženým CSS, odľahčeným a rozdeleným `svg/<hash>.js` a adresárom pre jednotlivé komponenty `i18n/<Comp>/<lang>.js`) a podadresár `dl/`.

- `--dl`：Prvý krok vytvorí výsledkový adresár, predvolene `dist/dl`
- --out: Adresár výstupu publikovaného balíka, predvolene `dist/pub`
- --name: názov balíčka pre generovaný `package.json`, predvolene `@webc.site/ui`
- --ver: určuje verziu balíčka; ak sa vynechá, načíta sa `package.json` z aktuálneho pracovného adresára alebo sa použije predvolená hodnota `0.1.0`

### `add <comp..>`

Z produktu `dl` z prvého kroku sa do cieľového adresára stiahnu všetky komponenty npm a prenesú sa ich závislosti, pričom sa neupravuje `package.json` hostiteľského projektu. Vo výstupnom adresári sa zároveň udržiava súbor `cache.csv`, ktorý chráni lokálne ručne upravené súbory (ak sa zistia lokálne úpravy, predvolene sa preskočia a neprečerpajú).

- `<comp..>`：Povinný polohový parameter, podporuje názvy komponentov (`Copy`), názvy balíkov s obmedzením (`@scope/pkg@ver/Comp`) alebo online adresy URL
- `--from, --src`: zdroj komponentu, podporuje názov npm balíka, lokálny priečinok alebo vzdialenú HTTP adresu, predvolene `@webc.site/ui`
- Cieľový adresár pre výstup, predvolene `src/ui`
- `--lang`：Určuje zoznam kódov jazykov, ktoré sa majú stiahnuť (pôvodný jazyk sa vždy zachová; pri vynechaní sa stiahnu všetky dostupné jazyky)
- `--force`: V prípade existencie lokálne upravených súborov ich vynútene prepíše, predvolená hodnota `false`

### `site`

Buduje publikovateľnú statickú výstavnícku stránku komponentov; výstup: viacjazyčné HTML, `/ls/<lang>.json`, nezávislý démonstratívny jazykový balík komponentu `/i18n/demo/<Comp>/<lang>.js` a `/c/` online balík na publikovanie komponentov.

- `--ui-dir`：koreň adresára knižnice komponentov, predvolene `ui`
- `--site-dir`: adresár zdrojového kódu prezentačnej stránky, predvolene `site`
- `--conf, -c`: cesta k konfiguračnému súboru stránky, predvolene číta `<site-dir>/site.nt`
- `--from`: kód zdrojového jazyka, predvolene `zh`
- `--ext`: rozšírenie odkazu na routu (napr. `.html` alebo prázdny reťazec)
- `--out`: výstupný adresár, predvolene `dist/site`
- `--suffix`: prípona názvu súboru jazykového balíka s hashom obsahu, predvolene `.js`
- `--s3`: nahraje produkčné jazykové balíky hlavnej stránky pomocou [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) do objektového úložiska, predvolene `false`
- `--tran`: pred budovaním vykoná inkrementálny preklad `tran` (ak v korennom priečinku existuje `i18n.nt`, vykoná úplný preklad podľa jeho pravidiel), predvolene `false`
- `--preview`: po budovaní spustí lokálnu HTTP preview službu (vrátane skoku pri 404), predvolene `false`
- `--port`: port lokálnej prehliadky, predvolene `4173`
- `--host`: adresa hostiteľa lokálnej prehliadky, predvolene `127.0.0.1`

### `i18n`

Prehľadá všetky položky komponentov v adresári a zostaví jazykové balíky pre vývojový režim podľa komponentových modulov alebo pre produkčný režim podľa hashov obsahu.

- `--dir`: pole adresárov na prehľadávanie, predvolene `['ui']`
- `--from`: kód rezervného zdrojového jazyka, predvolene `zh`
- `--mode`: režim zostavenia, podporované hodnoty `prod` a `dev`, predvolene `prod`
- `--suffix`: prípona názvu produkčného balíka; po nastavení na prázdny reťazec sa použije iba meno s hashom, predvolene `.js`
- `--out`: lokálny výstupný adresár, predvolene `dist/i18n`
- `--s3`: nahrať produkčné jazykové balíky do objektového úložiska a vrátené odkazy zapísať do `lang_map`, predvolene `false`
- `--tran`: pred zostavením najprv zavolať `tran` na preklad položiek, predvolene `false`
- `--include-demo`: určuje, či zahrnúť položky z adresára `demo`, predvolene `false`

### `tran`

Najprv pomocou [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) overiť syntax jednovrstvových súborov `.nt` a interpolačné premenné, následne zavolať [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) na preklad položiek a dokumentácie.

- `--dir`: pole adresárov na preklad; ak je prázdne a existuje `i18n.nt`, postupuje sa podľa pravidiel konfiguračného súboru
- `-c, --conf`: určiť cestu ku konfiguračnému súboru úlohy
- `--from`: kód zdrojového jazyka, predvolene `zh`
- `-t, --to`: určiť pole kódov cieľových jazykov; podporuje sa oddelenie čiarkami alebo opakované zadanie parametra
- `--api-conf`: cesta ku konfiguračnému súboru rozhrania modelu (predvolene sa číta `I18N_API_CONF` alebo systémový konfiguračný adresár `i18n.site/api.nt`)
- `-j, --jobs`: celkový limit súbežnosti prekladu
- `--theirs`: pri existencii konfliktov Git uprednostniť stranu zlúčenia, predvolene `false`
- `--purge`: vymazať vyrovnávaciu pamäť prekladov v cieľovom adresári a ukončiť bez volania prekladateľského rozhrania, predvolene `false`
- `--check`: pred prekladom vykonať kontrolu štruktúry `.nt`; možno ju preskočiť pomocou `--no-check`, predvolene `true`
- `--plain`: nútiť výstup priebehu prekladu riadok po riadku; predvolene sa v termináli automaticky obnovuje ukazovateľ priebehu, predvolene `false`
- `--quiet`: zakázať výstup priebehu prekladu v reálnom čase, predvolene `false`
- `--retry`: Počet kôl automatického opakovania prekladu pri zlyhaní niektorých súborov, predvolene `3`

## Konfiguračné súbory

### Konfigurácia prekladateľských úloh `i18n.nt`

Pri spustení `webc tran` bez uvedenia `--dir` sa v pracovnom adresári vyhľadá `i18n.nt`:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: cesta k adresáru `i18n` na prehľadávanie alebo šablóna so zástupnými znakmi
- `from`: kód zdrojového jazyka
- `to`: zoznam kódov cieľových jazykov; po vynechaní sa prekladá do všetkých podporovaných jazykov

Konfiguráciu rozhrania modelu `api.nt`, terminologickú databázu `i18n.term.nt` a mechanizmus vyrovnávacej pamäte prekladu jednotne spravuje [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

### Premenné prostredia pre nahrávanie do objektového úložiska

Pri zapnutí `--s3` sa jazykové balíky pomocou [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) nahrávajú podľa hashu obsahu; pomocou `--suffix` sa určuje, či sa vytvorí objekt s príponou alebo bez nej.
