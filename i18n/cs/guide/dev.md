# Proces vývoje komponentů

Čtyřvrstvá architektura komponentů pro opětovné použití a uzavřený vývojový cyklus.

## 1. Vrstvení a opětovné použití společného kódu

- Vrstva platformních primitiv [pkg/](../../../pkg/): Uchovává kompilátor, runtime primitiva a nástroje pro sestavení; neobsahuje vizuální motivy ani obchodní logiku
- Vrstva nástrojů v čisté JS (`ui/<name>/`, nízká kamelečí notace, např. [dom](../../../ui/dom/), [key](../../../ui/key/), [lazyMount](../../../ui/lazyMount/), [link](../../../ui/link/), [outTap](../../../ui/outTap/), [router](../../../ui/router/), [rx](../../../ui/rx/), [scrollHide](../../../ui/scrollHide/), [scrollSpy](../../../ui/scrollSpy/), [store](../../../ui/store/)): Uchovává chování a nástrojovou logiku v čisté JS, které lze opětovně použít mezi komponenty; neobsahuje `_.styl` ani `demo/`, může jako plnohodnotný modul participovat na `webc add` nebo importu jednoho souboru přes CDN. Na demonstračním webu se podle účelu řadí do kategorií „čisté skripty" nebo „žádosti a směrování"
- Vrstva základních stylových komponentů (třída `style`, vysoká kamelečí notace): Např. [Lg](../../../ui/Lg/) (designové tokeny a skleněný materiál), [Bg](../../../ui/Bg/) (bezšvové plátno na pozadí), [Btn](../../../ui/Btn/) (sjednocený systém tlačítek), [Badge](../../../ui/Badge/), [DocGrid](../../../ui/DocGrid/), [Load](../../../ui/Load/); `_.js` neexportuje žádnou JS logiku, pouze importuje vlastní `_.styl` a základní stylové komponenty jako vedlejší účinek
- Vrstva interaktivních a obsahových komponentů (třída `ui`, vysoká kamelečí notace): Využívá základní stylové komponenty a nástrojové moduly v čisté JS; exportuje rozhraní pro připojení čistých funkcí a vrací odpojovací handle nebo sadu ovládacích prvků (při více handlech se `unmount` umístí na konec; při 4 a více položkách se vrací objekt s pojmenovanými vlastnostmi)
- Vrstva sestavování demonstračního webu [site/](../../../site/): Zachovává konfiguraci stránek [site.nt](../../../site/site.nt), kostru v Pugu a vstupní skripty; veškerá obecná interakce, primitiva a rozvržení se přesouvají do `ui/` nebo `pkg/`
- Společné demonstrační rozvržení [ui/_demo/](../../../ui/_demo/): Adresář s prefixem `_` slouží komponentům `demo/` k opětovnému použití funkcí pro generování ukázkových dat a společných stylových rozvržení (např. `.DemoRow`, `.DemoCol`, `.DemoMsg`). Kompilační a distribuční proces adresáře s prefixem `_` automaticky ignorují

## 2. Generátor a struktura adresářů

- Před vytvořením nové komponenty nejprve prohledejte existující komponenty v [ui/](../../../ui/) a [Rychlý přehled komponentů](../../../skill/ls.md); základní funkcionality, které lze opětovně použít, využijte nebo rozšiřujte jako první.
- Generátor automaticky aktualizuje [skupiny komponentů](../../../site/compGroup.js). Nástroje v nízké kamelečí notaci patří do `cat_js`, komponenty ve vysoké kamelečí notaci do `cat_ui`; lze také pomocí `--cat` zadat existující skupinu. V kořenovém adresáři úložiště spusťte `bun new motionCurve` pro vytvoření komponenty v nízké kamelečí notaci s čistým skriptem. Generátor vytvoří pouze `_.js` a `i18n/zh/README.md`. Nahraďte ukázkové funkce a ověřte samostatný import i skutečné volání. Jako vzor lze použít [ease](../../../ui/ease/) a [textSegment](../../../ui/textSegment/).
- Komponenty se styly a demonstrací používají vysokou kamelečí notaci; spuštěním následujícího příkazu vytvořte kompletní adresářovou strukturu.

```sh
bun new Alert
```

- Konvence struktury adresářů:
  - `ui/<Comp>/_.js`: Hlavní vstupní bod komponenty
  - `ui/<Comp>/_.styl`: Styly komponenty
  - `ui/<Comp>/demo/`: Samostatný vstupní bod pro náhled a demonstrační položky v `demo/i18n/zh/_.nt` (`dl`/`pub` a `add` se automaticky ignorují)
  - `ui/<Comp>/i18n/zh/_.nt`: Čínské položky komponenty (obsahují pouze text potřebný pro samotnou komponentu)
  - `ui/<Comp>/i18n/zh/README.md`: Čínská dokumentace komponenty
  - `ui/<Comp>/svg/`: Vlastní SVG ikony komponenty (vytvořte podle potřeby)

## 3. Psaní logiky komponenty (`ui/<Comp>/_.js`)

- Před vývojem si přečtěte [Kódovací konvence JS](../../../skill/js.md) (čisté funkce bez `class`, šipkové funkce, slučování deklarací `const`, proměnné seznamů končící na `_li`, komentáře v angličtině).
- Uzly, dotazy a čištění importujte jednotně z [dom](../../../ui/dom/) (`../dom/_.js`):
  - Kontejnery a značky: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Operace a dotazy: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Události a odpojování: `$on`, `$esc`, `$root`, `$un` (sdružuje více odpojovacích funkcí a zajišťuje idempotentní čištění), `$unPush` (shromažďuje pouze volitelné odpojovací handle funkčního typu)
- Nepoužívejte přímo `document.createElement`; při čištění nebo nahrazování poduzlů dynamických seznamů použijte `$rm` nebo `$clear` a nespoléhejte se na `.textContent = ''`, aby se chování v prohlížeči a bezhlavém testovacím prostředí shodovalo.
- Komponenty nesmějí přímo odesílat obchodní žádosti. Povinná rozhraní se předávají podle pozice do `init(load, submit)`; zpětná volání pro stejnou volitelnou funkci se jednorázově předávají podle pozice do `setXxx(a, b, c)` a celá sada se registruje i odregistruje najednou. Demonstrace používá lokální data, zatímco produkční web si vlastní zpětná volání pro žádosti vloží sám. Úplný příklad najdete v [Průvodci vývojem komponentů](../../../skill/webc.md).
- Komponenty přijímající externí seznamy nebo značky musí podporovat načítač `(lang) => ...` nebo poskytovat obslužné rutiny pro aktualizaci na místě, např. `init(title, item_li)`. Nezávislý stav se aktualizuje pomocí `setActive`, aby při přepínání jazyka proběhly synchronní změny bez obnovení stránky a zachoval se stav uživatelské interakce (podrobněji v [Standardy pro více jazyky a dokumentaci](./i18n.md)).
- Závislosti mezi komponentami se přímo importují pomocí relativních cest (např. `import '../Btn/_.js'` nebo `import scrollHide from '../scrollHide/_.js'`). [dl.js](../../../pkg/cli/src/cmd/dl.js) a `webc add` automaticky vyřeší a předají transitivní závislosti.

## 4. Napsání stylů a ikon (`ui/<Comp>/_.styl`)

- Dodržujte [Standardy pro styly a bezproblémový design](./styl.md), upřednostňujte opětovné použití tokenů proměnných `Lg` a tříd `Btn`/`Badge`; `@import` mezi komponentami je zakázán.

## 5. Napsání samostatné demonstrace a dokumentace

- Standardy pro demonstrace najdete v [Průvodci demonstracemi a laděním](./demo.md), standardy pro položky a README pak v [Standardech pro více jazyky a dokumentaci](./i18n.md).

## 6. Testování a vizuální převzetí

1. Do [ui.component.test.js](../../../test/ui.component.test.js) doplňte jednotkové testy nové komponenty. Pokud jde o přidávání nebo odstraňování souborů v adresáři `ui/` nebo změny závislostí mezi komponentami, současně aktualizujte [site.test.js](../../../test/site.test.js), [dist.test.js](../../../test/dist.test.js) a [cli.test.js](../../../test/cli.test.js).
2. Spusťte `bun test` a ověřte chování komponenty, dvoustupňové sestavení (`dl` -> `pub`), instalaci závislostí přes `add` i sestavení demonstračního webu.
3. Spusťte `bun dev <Comp>` a `bun dev`, v prohlížeči otevřete `http://127.0.0.1:3000` a zkontrolujte zobrazení na stolním počítači (`1280x800`) i mobilním zařízení (`390x844`).

## 7. Závěrečná kontrola a překlad do více jazyků

- Ve srovnání s [Standardy pro kód v JS](../../../skill/js.md) a [Standardy pro styly a bezproblémový design](./styl.md) zkontrolujte duplicitní kód a konflikty názvů tříd.
- Poté, co jsou čínská dokumentace a položky potvrzeny jako finální, spusťte `bun run tran` pro synchronní generování verzí v ostatních jazycích.
