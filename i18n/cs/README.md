# webc

Systém bezramcových funkčních komponent a řetězec nástrojů pro sestavení napříč Webem i Lynxem.

Každý komponent je uložen v samostatném adresáři se zdrojovým kódem, styly, vícejazyčnými položkami a vstupním bodem pro náhled; v fázi sestavení je podporovaná výstup nativních ESM produktů bez závislostí na npm, které lze přímo stáhnout a upravit nebo načíst pomocí `import` z online URL.

Na základě [oxc-parser](https://www.npmjs.com/package/oxc-parser) se volání `$i18n` během kompilace přepíší na přístup k jazykovému balíčku čtením podle polohevého indexu; při přepnutí jazyka se text rozhraní obnoví na místě bez nutnosti znovu načtení stránky.

Během vývoje se položky načítají na úrovni jednotlivých komponentů podle potřeby s podporou aktualizace za chodu; samostatně publikované balíčky načítají příslušný jazyk podle potřeby na úrovni komponentu; při sestavení celého webu se jazyky sloučí do souborů s obsahovým hashelem, které lze volitelně nahrát do objektového úložiště nebo zapsat do místního adresáře.

## Instalace

Globální instalace nástroje pro příkazový řádek (je nejdříve třeba nainstalovat [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Použití

Vytvoření komponentu, spuštění náhledu prezentačního webu, dvoustupňové sestavení samostatného balíčku komponentu a jeho stažení do spotřebitelského projektu:

```sh
# Vytvoření kostry nového komponentu
webc new Alert

# Spuštění náhledu prezentačního webu se všemi komponenty
webc dev

# Spuštění izolovaného ladění jednoho komponentu (volitelné zapnutí ladicího toku Lynx)
webc dev Copy --lynx

# První krok: sestavení čitelného, stahovatelného komponentu bez závislostí na npm do dist/dl
webc dl

# Druhý krok: sestavení dvouvrstvého balíčku s online odkazem URL a publikací na npm z dist/dl do dist/pub
webc pub

# Stažení komponentu a jeho závislostí bez npm z CDN nebo místního adresáře do src/ui (bez úprav souboru package.json)
webc add Copy Toast -o src/ui

# Sestavení produkčních prostředků celého webu a jazykových balíčků s obsahovým hashelem
webc build --target all
```

Produkty druhého kroku lze rovněž importovat přímo v prohlížeči nebo ve front-endovém kódu prostřednictvím online URL:

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## Struktura balíčku

- [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli): nástroj pro příkazový řádek integrující kostru, ladění, překlad, dvoustupňové sestavení, stažení bez npm a proces balení celého webu
- [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile): kompilátor abstraktních syntaxových stromů pro `$i18n`, skener importovaných závislostí a kompilační validátor jazykových balíčků `.nt`
- [@webc.site/i18n](https://www.npmjs.com/package/@webc.site/i18n): správa vícejazyčného stavu, globální sběrnice napříč instancemi, vysílání mezi kartami a běhové načítací programy pro obě platformy
- [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild): plugin pro [Rsbuild](https://rsbuild.dev/) a middleware prezentačního webu, které sjednocují konfiguraci sestavení pro Web a [Lynx](https://lynxjs.org/)
- [@webc.site/web](https://www.npmjs.com/package/@webc.site/web): nativní operace s uzly prohlížeče, vstřikování stylů, vazba událostí, schránka a primitiva pro virtuální posuvníky
- [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx): primitiva pro uzly sladěné na obou platformách na základě Lynx Element PAPI a dvouvláknový most mezi hlavním a pozadím
- [@webc.site/rx](https://www.npmjs.com/package/@webc.site/rx): minimalistické reaktivní kontejnery hodnot založené čistě na funkcích a primitiva pro odvozené odběry

## Adresáře komponentů

Každý komponent se nachází v `ui/<název komponentu>/` a sám v sobě obsahuje všechny prostředky pro spuštění i dokumentaci:

- `_.js`: hlavní vstupní bod komponentu, exportuje funkci pro připojení `(dom, ...args) => unmount`
- `_.styl`: styly ve formátu [Stylus](https://stylus-lang.com/), psané v rozsahu kořenové třídy komponentu; mezi komponentami se `@import` nepoužívá
- `i18n/<jazyk>/_.nt`: jednovrstvé ploché položky ve formátu klíč-hodnota s podporou šablonovací interpolace [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
- `i18n/<jazyk>/README.md`: dokumentace komponentu, první řádek s nadpisem slouží jako souhrn v indexu prezentačního webu
- `demo/`: samostatný vstupní bod pro náhled, při sestavování samostatného stahovatelného balíčku se automaticky ignoruje

## Vestavěné komponenty

- [Box](https://atomgit.com/anydb/webc/tree/main/ui/Box): kontejnerová karta se štítkem a víceřádkovým popisem
- [Copy](https://atomgit.com/anydb/webc/tree/main/ui/Copy): tlačítko pro kopírování jedním kliknutím se stavovým upozorněním a automatickým vrácením do původního stavu
- [I18n](https://atomgit.com/anydb/webc/tree/main/ui/I18n): rozevírací výběr jazyka
- [Scroll](https://atomgit.com/anydb/webc/tree/main/ui/Scroll): kontejner s přizpůsobitelným plovoucím posuvníkem napříč platformami
- [Tab](https://atomgit.com/anydb/webc/tree/main/ui/Tab): panel s kartami pro přepínání stavů
- [Toast](https://atomgit.com/anydb/webc/tree/main/ui/Toast): horní lehké upozornění s podporou automatického zavření, nahrazení ve frontě a ukončení stiskem Esc

## Konfigurace překladu

Při spuštění `webc tran` nebo při předání `--tran` do příkazu sestavení se položky `.nt` a dokumentace překládají prostřednictvím [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Příklad `i18n.nt` v kořenovém adresáři úložiště:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: zástupný výraz pro adresáře určené ke skenování a překladu
- `from`: kód zdrojového jazyka
- `to`: seznam kódů cílových jazyků; při vynechání se překládá do všech cílových jazyků vestavěných v nástroji

Podrobné popisy rozhraní jednotlivých podbalíčků a úplný seznam parametrů příkazového řádku najdete v dokumentaci k [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli).
