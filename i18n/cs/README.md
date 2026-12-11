# webc

Minimalistická soustava funkcionálních webových komponent bez frameworku a nástrojový řetězec pro sestavování.

Každá komponenta má samostatný adresář se zdrojovým kódem, styly, multijazyčnými záznamy a vstupním bodem pro náhled; při sestavování lze generovat nativní ESM artefakty s nulovou závislostí na npm, které lze přímo stáhnout a upravit nebo importovat přes online URL `import`.

Na základě [oxc-parser](https://www.npmjs.com/package/oxc-parser) se volání `$i18n` v době kompilace přepíše na přístup k jazykovému balíčku podle pozicního indexu – při přepojení jazyka se text rozhraní obnoví na místě bez načtení stránky.

Během vývoje se záznamy načítají na požádání podle komponenty s podporou hot-reload; samostatné publikované balíčky i demo komponenty každé lenivě načítají příslušný jazykový balíček na požádání podle komponenty; hlavní texty celého webu se slučují podle jazyka do souborů s obsahovým hashem, volitelně nahrat do objektového úložiště nebo zapsat do lokálního adresáře.

## Průvodce vývojem

- [Průběh vývoje komponent](./dev.md): čtyřvrstevná architektura opakovatelného použití, vytvoření šablony, psaní logiky a proces příjmu
- [Specifikace stylů a beševného designu](./styl.md): základní systém `Lg`/`Bg`/`Btn`, prevence konfliktů názvů tříd a specifikace liquid glass
- [Průvodce psáním a laděním demo](./demo.md): náhled bez backendu, na-požádání multijazyky, hot-reload a kontrolní seznam příjmu v prohlížeči
- [Specifikace compile-time i18n a dokumentace](./i18n.md): formát záznamů, makro `$i18n`, responzivní obnova dynamických zdrojů dat a překlad

## Instalace

Globální instalace nástroje příkazové řádky (vyžaduje předchozí instalaci [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

Při vývoji v tomto repozitáři lze po instalaci závislostí spouštět skripty:

```sh
bun i
bun dev
bun test
```

## Použití

Vytvoření komponenty, spuštění náhledu showcase webu, dvoustupňové sestavení samostatného balíčku komponenty a stažení do spotřebitelského projektu:

```sh
# Vytvoření šablony nové komponenty
webc new Alert

# Spuštění náhledu showcase webu s veškerými komponentami (v prohlížeči otevřete http://127.0.0.1:3000)
webc dev

# Spuštění izolované ladění jediné komponenty (v prohlížeči otevřete http://127.0.0.1:3000)
webc dev Copy

# Sestavení a lokální náhled samostatného statického showcase webu (HTML + Islands + lazy-load jazykových balíčků pro demo)
webc site --preview

# Krok 1: Sestavení čitelných, stažitelných komponent bez závislostí npm do dist/dl
webc dl

# Krok 2: Sestavení dvouvrstevného balíčku (online URL reference + npm publikace) z dist/dl do dist/pub
webc pub

# Stažení komponent a jejich závislostí bez npm z CDN nebo lokálního adresáře do src/ui (není měněn package.json)
webc add Copy Toast -o src/ui
```

Výsledek sestavení z druhého kroku lze také přímo importovat v prohlížeči nebo ve front-endovém kódu přes online URL (čistě stylové komponenty se importují pouze jako vedlejší efekt):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## Struktura balíčků

- [@webc.site/cli](../../pkg/cli/): nástroj příkazové řádky integrující šablony, ladění, překlad, dvoustupňové sestavení, stažení bez npm a balení statického webu
- [@webc.site/compile](../../pkg/compile/): kompilátor AST `$i18n`, skener importovaných závislostí a validátor sestavení jazykových balíčků `.nt`
- [@webc.site/i18n](../../pkg/i18n/): správa stavu multijazykovosti, globální buse přes instancie, broadcast mezi záložkami a runtime on-demand loader
- [@webc.site/rsbuild](../../pkg/rsbuild/): plugin [Rsbuild](https://rsbuild.dev/) integrující validaci Stylus, generátor společného bootstrapu a kompilační transformaci `$i18n`
- [@webc.site/site](../../pkg/site/): engine statických webů a demo sub-balíčků založený na Pug a bezregexu Markdown (včetně site mapy, RSS, RealFavicon a časové osy historie)

## Adresář komponent

- `ui/<jméno_modulu/>`: všechny samostatně odkazovatelné a stažitelné first-class moduly jsou ploše uspořádány pod [ui/](../../ui/):
  - Nástroje v čisté JS (názvy v camelCase, např. [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [pjax](../../ui/pjax/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/) atd.): výchozí obsah zahrnuje pouze `_.js` a `i18n/<jazyk>/README.md` (moduly vyžadující interaktivní vyzkoušení, jako je `dom`, mohou obsahovat také `demo/`), bez `_.styl`
  - Základní stylové komponenty (třída `style`, názvy v PascalCase): obsahují pouze `_.styl` a vstupní soubor s vedlejším účinkem `_.js` bez jakéhokoli exportu JS (importuje vlastní styly i závislé základní styly), odkazují se přímo formou `import 'https://.../Load.js'`
  - Interaktivní a layoutové komponenty (třída `ui`, názvy v PascalCase): obsahují `_.js`, `_.styl`, `i18n/<jazyk>/README.md` a `demo/`, exportují rozhraní pro připojení čistých funkcí
  - `i18n/<jazyk>/_.nt`: jednovrstevné plohé klíč-hodnota záznamy, podporují šablonovou interpolaci [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
  - `demo/`: samostatný vstupní bod náhledu a demo-exkluzivní záznamy `demo/i18n/<jazyk>/_.nt`; při sestavení balíčků komponent `dl`/`pub` a jazykových balíčků hlavního webu se automaticky izolují, nezahrnují se do hlavní stránky
- `site/`: vrstva sestavování showcase webu s komponentami, viz [site/](../../site/), sestavuje kostru celého webu a interaktivní ostrovy na základě [site.nt](../../site/site.nt) a šablon Pug

## Vestavěné komponenty

### Základní styly

- [Badge](../../ui/Badge/): značka liquid glass
- [Bg](../../ui/Bg/): beševné hedvábné měkké světlo pozadí plátna
- [Btn](../../ui/Btn/): unifikovaný systém tlačítek liquid glass
- [DocGrid](../../ui/DocGrid/): styly mřížkového rozložení dokumentu ve dvou i třech sloupcích
- [Lg](../../ui/Lg/): základní materiál liquid glass a design tokeny
- [Load](../../ui/Load/): kruhová CSS animační ikona načítání a zástupný kontejner

### Interakční komponenty

- [Back](../../ui/Back/): kulaté frosted glass tlačítko pro návrat
- [Box](../../ui/Box/): modální popup okno (podporuje masku, tlačítko zavřít a zavření klávesou Esc)
- [Captcha](../../ui/Captcha/): binární vizuální interaktivní ověření bez závislostí a proces popup okna
- [Card](../../ui/Card/): beševné frosted glass karty a seznamy
- [CmdTab](../../ui/CmdTab/): kontejner pro přepínání záložek příkazového řádku a zdrojů instalace
- [Copy](../../ui/Copy/): komponenta tlačítka s ikonou pro kopírování jedním klikem (s bublinkovým tipem a automatickým vrácením)
- [I18n](../../ui/I18n/): tlačítko pro přepínání jazyků a dialogové okno s virtuálním posuvným výběrem
- [Input](../../ui/Input/): vstupní pole s plovoucím štítkem ve stylu tekutého skla (podporuje RTL a stav chyby)
- [Menu](../../ui/Menu/): navigační menu bočního panelu s efektem mlžného skla
- [Nav](../../ui/Nav/): průhledná plovoucí navigační lišta s připnutím k vrchu
- [NavMenu](../../ui/NavMenu/): responzivní horní navigační lišta a vysklídané menu na mobilních zařízeních
- [Pop](../../ui/Pop/): lehká komponenta plovoucího skleněného bublinkového tipu
- [Scroll](../../ui/Scroll/): lehký kontejner s virtuálními překrytými posuvnými lištami
- [Search](../../ui/Search/): komponenta globálního panelu příkazů pro vyhledávání (podporuje přepínání jazyka bez obnovení stránky)
- [Select](../../ui/Select/): rolovací výběr ve stylu tekutého skla (podporuje dynamické obnovování možností)
- [Side](../../ui/Side/): vysklídaný panel s efektem mlžného skla vysklídaný zleva nebo zprava
- [Tab](../../ui/Tab/): komponenta pro přepínání záložek (podporuje plynulé bezševné zapuštěné rohy, aktualizaci záložek a persistenci)
- [Timeline](../../ui/Timeline/): boční panel časové osy blogu sroupovaného podle let a vysklídaný panel na mobilních zařízeních
- [Toast](../../ui/Toast/): skládaná lehká lišta zpráv (podporuje běžný i chybový stav)
- [Toc](../../ui/Toc/): plovoucí panel obsahu s automatickým zvýrazňováním podle posouvání textu

### Typografie obsahu

- [Code](../../ui/Code/): světlý kontejner pro zobrazení kódu s kopírováním jedním klikem
- [H1](../../ui/H1/): centrovaná nadpisová hlavička s kovovým gradientem
- [Md](../../ui/Md/): lehká bezpečná komponenta pro vykreslování Markdownu (včetně hydratačního tlačítka pro kopírování bloků kódu)
- [O](../../ui/O/): modrý kruhový oddílový podnadpis

### Nástroje v čistém JS

- [key](../../ui/key/): určování stavu klávesnicového vstupu a přístupné spuštění
- [lazyMount](../../ui/lazyMount/): lenivé připojení náročných demonstrací nebo modulů při průsečíku s viewportem
- [link](../../ui/link/): záchyt odkazů ve stejné doméně a označení externích odkazů jako `_blank`
- [markdown](../../ui/markdown/): analyzér Markdownu jako konečný automat bez regulárních výrazů s bezpečnostním filtrem
- [math](../../ui/math/): kompilátor TeX do MathML bez regulárních výrazů, načítaný na vyžádání
- [outTap](../../ui/outTap/): naslouchání klikům mimo prvek
- [pjax](../../ui/pjax/): plynulý přepínač hlavní oblasti stránky bez celkového obnovení
- [rx](../../ui/rx/): minimální kontejner reaktivních hodnot s odvozenými předplatnými
- [scrollHide](../../ui/scrollHide/): skrytí při posouvání dolů a zobrazení při posouvání nahoru
- [scrollSpy](../../ui/scrollSpy/): naslouchání posouvání a sledování pozic nadpisů dokumentu
- [store](../../ui/store/): lokálně perzistentní čtení a zápis klíčových hodnot

## Testování a ověření

V kořenovém adresáři repozitáře spusťte `bun test` pro provedení kompletní sady testů, které pokrývají:

- přepisování `$i18n` v době kompilace, skenování závislostí, izolaci hranic položek v `demo/` a validaci `.nt`
- runtime bezhlavých komponent, analyzátory Markdownu/MathML bez regulárních výrazů a přepínání jazyků v reálném čase
- dvoukrokové distribuční sestavení (`dl` -> `pub` -> `add`), tok CLI a sestavení samostatné statické prezentní stránky

## Konfigurace překladu

Při spuštění `webc tran` nebo předání `--tran` do příkazu sestavení se položky `.nt` a dokumenty překládají pomocí [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Ukázkový soubor [i18n.nt](../../i18n.nt) v kořenovém adresáři repozitáře:

```nt
-
  dir: ./**/i18n
  from: zh
-
  dir: site/doc
  from: zh
```

- `dir`: zástupný výraz pro adresář k naskenování a překladu
- `from`: kód zdrojového jazyka
- `to`: seznam kódů cílových jazyků; pokud je vynechan, přeloží se do všech vestavěných cílových jazyků nástroje

Popis rozhraní jednotlivých subbalíčků a úplný seznam parametrů příkazové řádky naleznete v [dokumentaci CLI](../../pkg/cli/i18n/zh/README.md).
