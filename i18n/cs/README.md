# WebC · Rámový systém webových komponent

Minimalistický bezrámový funkcionální systém webových komponent a nástrojový řetězec pro vícejazyčné statické weby.

Každý modul se nachází v nezávislém adresáři se zdrojovým kódem, styly, vícejazyčnými položkami a vstupem do náhledu; lze ho sestavit jako nativní ESM výstup s nulovou závislostí na npm, ke stažení a úpravě, nebo ke vložení přes online adresu.

Na základě [oxc-parser](https://www.npmjs.com/package/oxc-parser) se v době kompilace přepisují volání `$i18n`: při vývoji se texty odebírají podle názvu klíče, při publikaci podle indexu; přepnutí jazyka aktualizuje texty rozhraní in-place.

## Rychlý start

Instalace globálního nástroje do příkazové řádky (vyžaduje předchozí instalaci [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

Inicializace webu, vytvoření komponent, lokální náhled, zavádění společných komponent na vyžádání a sestavení statického webu:

```sh
# Inicializujte novou stanici v adresáři pracovního prostoru (souběžně naklonujte/aktualizujte webc a skill a automaticky vytvořte symbolické odkazy)
webc init my-site

# Vytvoření šablony nové komponenty
webc new Alert

# Spuštění ukázkového webu nebo náhledu jednotlivé komponenty (přístup na http://127.0.0.1:3000)
webc dev
webc dev Copy

# Stáhnutí společných komponent a jejich závislostí do ext/webc (bez úpravy package.json)
webc add Copy Toast

# Dvoufázové sestavení samostatného balíčku komponent (dist/dl – zdrojový kód ke stažení, dist/pub – online import a npm balíček)
webc dl
webc pub

# Sestavení a náhled statického webu
webc site --preview
```

Lze také přímo importovat výstup druhé fáze sestavení v prohlížeči nebo ve frontendovém kódu (čistě stylové komponenty se importují pouze jako vedlejší efekt):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

Při vývoji v úložišti zdrojového kódu WebC:

```sh
bun i
bun dev
bun test
```

## Navigace dokumentace

Rychlé začátky:

- [Vytvoření a vývoj webu](./start/init.md): instalace nástrojů, inicializace webu, rozdělení adresářů a příkazy pro lokální vývoj
- [Konfigurace webu a organizace dokumentace](./start/site.md): routy v `site.nt`, groupování `index.nt` a `name.md` a přepisování šablon
- [Opakované využití komponent a správa symbolických odkazů](./start/add.md): opakované použití společných komponent a transitivních závislostí přes `webc add`

Vývoj komponent:

- [Průběh vývoje komponent](./guide/dev.md): čtyřvrstvá architektura opakovaného využití, vytvoření kostry (scaffolding), psaní logiky a proces přijímání
- [Styly a návrhové zásady bezšvového designu](./guide/styl.md): základní systém `Lg`/`Bg`/`Btn`, ochrana před kolizí názvů tříd a zásady tekutého skla
- [Průvodce tvorbou a laděním demonstrací](./guide/demo.md): náhled bez backendu, vícejazyčnost na vyžádání, aktualizace za běhu (hot reload) a kontrolní seznam pro prohlížeč
- [Vícejazyčnost v době kompilace a dokumentační zásady](./guide/i18n.md): formát položek, makro `$i18n`, aktualizace dynamických zdrojů dat a automatický překlad pomocí `webc tran`
- [Stránka komponent](../../ui/): prohlížení všech publikovaných modulů a interaktivních živých demo

Sestavení a spolupráce:

- [Dvoufázové rozdělování komponent a online import](./ship/pack.md): `webc dl`, `webc pub`, online import přes URL a samostatná kompilace překladových položek
- [Sestavení a nasazení statického webu](./ship/deploy.md): tři režimy `page`, `s3`, `app`, generování indexu a kontrolní brána před odesláním
- [Spolupráce s umělou inteligencí a specifikace Skill](./ship/skill.md): automatické napojení `webc.skill`, seznam specifikací a uzavřený proces spolupráce

## Struktura balíčků a adresářů

- [@webc.site/3d](../../pkg/3d/): kompresor WGSL shaderů, loader Rspack a ověřovací nástroj WebGPU, podrobnosti viz [dokumentace 3D nástrojů](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): kostra (scaffolding), ladění, překlad, dvoufázové rozdělování, stahování komponent a příkazová řádka pro tvorbu webu, podrobnosti viz [dokumentace příkazové řádky](../../pkg/cli/i18n/zh/README.md)
- [@webc.site/compile](../../pkg/compile/): kompilátor syntaxového stromu `$i18n`, skener závislostí a validátor jazykových balíčků `.nt`
- [@webc.site/pugc](../../pkg/pugc/): izomorfický kompilátor šablon Pug, generuje serverové HTML a prohlížečské inkrementální DOM moduly
- [@webc.site/rsbuild](../../pkg/rsbuild/): plugin [Rsbuild](https://rsbuild.dev/) integrující validaci Stylusu, generátor bootstrapu a kompilační transformaci `$i18n`
- [@webc.site/site](../../pkg/site/): engine statických webů a vícejazyčného rozdělování balíčků založený na Pug a Markdown, podrobnosti viz [rozhraní sestavení webu](../../pkg/site/i18n/zh/README.md)

Rozdělení adresářů:

- `ui/<náměra_modulu>/`: všechny prvotřídní moduly, které lze nezávisle odkazovat a stahovat, rozdělené do čistých JS utilit (pojetí camelCase), základních stylů (PascalCase, čistě stylový vstup vedlejšího efektu) a interaktivních/typografických/3D komponent (PascalCase, obsahují `demo/` a `i18n/<jazyk>/`). Úplný seznam viz [stránka komponent](../../ui/).
- `site/`: vrstva sestavení ukázkového webu; na základě [site.nt](../../site/site.nt) a šablon Pug skládá kostru celého webu a interaktivní ostrovy.

## Specifikace Skill pro umělou inteligenci

Sdílený standardní repozitář `webc.skill` obsahuje propracovaná pravidla určená pro programovací agenty; provedení příkazu `webc init my-site` nebo spuštění `bun i` v navazující stanici (což spustí `webc hook install`) vede k souběžnému naklonování/aktualizaci nadřazených adresářů `../webc` a `../skill` a k automatickému vytvoření relativních symbolických odkazů. Úplný seznam standardů a postup spolupráce naleznete v dokumentu [Standardy spolupráce v oblasti umělé inteligence a Skill](./ship/skill.md); před zahájením vývoje si můžete rovnou prohlédnout [Rychlý přehled vestavěných komponent](../../skill/ls.md).

## Testování a ověření

V kořenovém adresáři úložiště spusťte `bun test` a `bun run check`, které pokrývají kompilační přepis `$i18n`, izolaci hranic závislostí, runtime bezhlavých komponent, parsování Markdown/MathML, dvoufázové sestavení rozdělování a sestavení statického webu. Použití překladu a nasazení podrobně viz [Vícejazyčnost v době kompilace a dokumentační zásady](./guide/i18n.md), [Sestavení a nasazení statického webu](./ship/deploy.md) a [Dokumentace příkazové řádky](../../pkg/cli/i18n/zh/README.md).
