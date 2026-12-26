# Průběh vývoje komponent

Čtyřvrstevnová architektura komponent s opětovným použitím a uzavřený vývojový cyklus.

## 1. Hierarchizace a opětovné použití společného kódu

- Vrstva platformních primitiv [pkg/](../../pkg/): uchovává kompilátor, běhová primitiva a nástroje pro sestavení; neobsahuje vizuální motivy ani oborovou logiku
- Vrstva čistých JS nástrojů (`ui/<name>/`, s názvy v malém camelCase, např. [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)): uchovává čistě JS chování a nástrojovou logiku využitelnou napříč komponentami; neobsahuje soubory `_.styl` ani složku `demo/`; lze ji používat jako plnohodnotný modul s příkazem `webc add` nebo importovat jako samostatný soubor přes CDN; na demonstračním webu se podle účelu řadí do kategorií „Čisté skripty" nebo „Požadavky a směrování"
- Základní vrstva komponent stylu (třída `style`, názvy v PascalCase): např. [Lg](../../ui/Lg/) (designové tokeny a skleněný materiál), [Bg](../../ui/Bg/) (bezešvé pozadí plátna), [Btn](../../ui/Btn/) (jednotný systém tlačítek), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); `_.js` nemá žádné JS exporty, provádí pouze vedlejší importy vlastního `_.styl` a základních komponent stylu
- Vrstva interaktivních a obsahových komponent (`ui` třída, velký kamelí zapis): opakuje základní stylové komponenty a čisté JS utilitní moduly, exportuje rozhraní čistých funkcí pro mount a vrací odkaz k unmount nebo kolekci ovládání (při více odkazích v tuple se `unmount` umisťuje naposledy, 4 a více položek vrací pojmenovaný objekt)
- Vrstva sestavování ukázkové stránky [site/](../../site/): zachovává konfiguraci stránky [site.nt](../../site/site.nt), Pug kostru a vstupní skript, obecné interakce, prymitivity a typografie jsou přesunuty do `ui/` nebo `pkg/`
- Sdílená demonstrační rozvržení [ui/_demo/](../../ui/_demo/): složky s prefixem `_` slouží v `demo/` komponent ke sdílení funkcí pro generování ukázkových dat a veřejných stylových vzorců rozvržení (např. `.DemoRow`, `.DemoCol`, `.DemoMsg`); proces kompilace a distribuce tyto složky s podtržkovým prefixem automaticky ignoruje

## 2. Šablony a plánování adresářů

- Před vytvořením nové komponenty nejdřív zkontrolujte existující komponenty v [ui/](../../ui/) a [index komponent](./README.md#内置组件), základní funkcionality, které lze opakovat, jsou prioritně opakovaně používány nebo rozšiřovány.
- Nejprve v [skupině komponent](../../site/compGroup.js) zaregistrujte název. Ve kořenovém adresáři repozitáře spusťte `bun new motionCurve` pro vytvoření čistě skriptové komponenty v lowercase camelCase. Scaffold vygeneruje pouze `_.js` a `i18n/zh/README.md`. Nahraďte ukázkovou funkci a samostatně ověřte nezávislý import i skutečné volající strany. Orientovat se můžete v [ease](../../ui/ease/) a [textSegment](../../ui/textSegment/).
- Komponenty se styly a ukázkou se pojmenovávají v UpperCamelCase; spusťte následující příkaz pro vygenerování kompletního adresáře.

```sh
bun new Alert
```

- Dohody o struktuře adresářů:
  - `ui/<Comp>/_.js`: hlavní vstupní bod komponenty
  - `ui/<Comp>/_.styl`: styly komponenty
  - `ui/<Comp>/demo/`: nezávislý vstupní bod pro náhled a ukázkové položky v `demo/i18n/zh/_.nt` (`dl`/`pub` i `add` jsou automaticky ignorovány)
  - `ui/<Comp>/i18n/zh/_.nt`: čínské položky komponenty (pouze texty používané tělem komponenty)
  - `ui/<Comp>/i18n/zh/README.md`: čínská dokumentace komponenty
  - `ui/<Comp>/svg/`: SVG ikony výhradně pro danou komponentu (vytvářeny při potřebe)

## 3. Psaní logiky komponenty (`ui/<Comp>/_.js`)

- Před vývojem si přečtěte [Pravidla pro JS kód](../../skill/js.md) (čisté funkce bez `class`, šipkové funkce, sloučená `const` deklarace, proměnné seznamů končí na `_li`, anglické komentáře).
- Uzly, dotazy a čištění se jednotně importují z [dom](../../ui/dom/) (`../dom/_.js`) jako primitivy:
  - Kontejnery a štítky: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Operace a dotazy: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Události a odinstalace: `$on`, `$esc`, `$root`, `$un` (sdružuje více funkcí pro odinstalaci a zajišťuje idempotentní vyčištění), `$unPush` (shromažďuje pouze volitelné descriptory odinstalace typu funkce)
- Přímo volat `document.createElement` je zakázáno; při úklidu nebo náhradě podřazených uzlů dynamických seznamů použijte `$rm` nebo `$clear`, nespolehejte se na `.textContent = ''`, abyste zajistili konzistentní chování v prohlížeči i v bezhlavém testovacím prostředí.
- Komponenty nesmí přímo odesílat byznysové požadavky. Povinná rozhraní se předávají jako poziční parametry do `init(load, submit)`, kazy pro stejnou volitelnou funkci se předávají najednou jako poziční parametry do `setXxx(a, b, c)`, čímž se celá sada registruje i odregistruje. Ukázka poskytuje lokální data, produkční web si sám injektuje kazy pro požadavky. Úplný příklad viz [Průvodce pro vývoj komponent](../../skill/webc.md).
- Komponenty přijímající externí seznamy nebo značky musí podporovat načítací funkci `(lang) => ...` nebo poskytovat obslužnou rutinu pro aktualizaci na místě, např. `init(title, item_li)`. Ne
- Mezikomponentové závislosti se importují přímo relativní cestou (např. `import '../Btn/_.js'` nebo `import scrollHide from '../scrollHide/_.js'`), [dl.js](../../pkg/cli/src/cmd/dl.js) i `webc add` automaticky vyřeší transitivní závislosti.

## 4. Psaní stylů a ikon (`ui/<Comp>/_.styl`)

- Držte se [Pravidel pro styly a bezšvý design](./styl.md), prioritně opakovaně používejte proměnné tokeny `Lg` a jména tříd `Btn`/`Badge`, křížové `@import` mezi komponentami je zakázáno.

## 5. Psaní nezávislých ukázek a dokumentace

- Pravidla pro ukázky srovnat [Průvodce ukázkami a laděním](./demo.md), pravidla pro položky a README srovnat [Pravidla pro vícerozhodnou lokalizaci a dokumentaci](./i18n.md).

## 6. Testování a vizuální přijetí

1. Doplňte jednotkové testy pro nové komponenty v [ui.component.test.js](../../test/ui.component.test.js); v případě přidání či odebrání v adresáři `ui/` nebo změny závislostí mezi komponentami souběžně aktualizujte [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) a [cli.test.js](../../test/cli.test.js).
2. Spusťte `bun test` pro ověření chování komponent, dvoukrokového sestavení (`dl` -> `pub`), instalace závislostí `add` a sestavení ukázkového webu.
3. Spusťte `bun dev <Comp>` i `bun dev`, v prohlížeči otevřete `http://127.0.0.1:3000` a zkontrolujte desktop (`1280x800`) i mobilní verzi (`390x844`).

## 7. Přezkoumání a vícejazyčný překlad

- Srovejte s [Pravidly pro kód JS](../../skill/js.md) a [Pravidly pro styl a bezšvový design](./styl.md), přezkuste duplicitní kód a konflikty jmen tříd.
- Po potvrzení konečného znění čínských dokumentů a výrazů spusťte `bun run tran` pro synchronní generování verzí v dalších jazycích.
