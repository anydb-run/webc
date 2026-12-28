# Postopek razvoja komponent

Arhitektura štirih ravni ponovne uporabe komponent in zaprti razvojni krog.

## 1. Razdelitev po ravneh in ponovna uporaba skupnega koda

- Platformski atomski sloj [pkg/](../../pkg/): vsebuje prevajalnik, atome izvajanja in gradbene orodja; brez vizualnih tem ali poslovne logike
- Sloj čistopisnih JS-orodij (`ui/<name>/`, z imeni v mešani mali kmečki pisavi, npr. [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)): vsebuje čistopisno JS-logiko in orodja za ponovno uporabo med komponentami; ne vsebuje datotek `_.styl` niti mape `demo/` ter se lahko kot polnopravni modul uporablja z ukazom `webc add` ali uvozi kot ena sama datoteka prek CDN-ja. Na predstavitvenem mestu se glede na namen razvršča v kategorije, kot sta »čisti skripti« oziroma »zahtevki in usmerjanje«.
- Komponente osnovnih slogov (razredi `style`, imenovanje v mešani velikosti): npr. [Lg](../../ui/Lg/) (zasnovni žetoni in stekleni materiali), [Bg](../../ui/Bg/) (brezšivno platno v ozadju), [Btn](../../ui/Btn/) (poenoten sistem gumbov), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); datoteka `_.js` ne izvaža nobenega JS-ja, temveč zgolj uvozi lastno datoteko `_.styl` in stranske učinke komponent osnovnih slogov
- Raven interaktivnih in vsebinskih komponent (razred `ui`, imenovanje v obliki PascalCase): ponovno uporablja osnovne komponente slogov in module čisto JS orodij, izvozi vmesnik čiste funkcije za namestitev ter vrne ročaj za odnamestitev ali kontrolno množino (pri veččlanskem tuple ročajev je `unmount` na koncu, pri 4 in več postavah se vrne poimenovan objekt)
- Sklopitvena raven predstavitvene spletne strani [site/](../../site/): ohranja konfiguracijo strani [site.nt](../../site/site.nt), Pug ogrodje in začetno skripto; splošno interakcijo, primitive in postavitev preseli v `ui/` ali `pkg/`
- Skupna predstavitvena postavitev [ui/_demo/](../../ui/_demo/): imenik s predpono `_` se uporablja za ponovno uporabo v komponentah `demo/` ter vsebuje funkcije za ustvarjanje zglednih podatkov in skupne slogovne postavitve (npr. `.DemoRow`, `.DemoCol`, `.DemoMsg`). Postopka kompilacije in distribucije samodejno izpuščata imenike s podčrtom v predponi.

## 2. Scaffolding in načrtovanje imenikov

- Pred ustvarjanjem nove komponente najprej preglejte obstoječe komponente v [ui/](../../ui/) in [indeks komponent](./README.md#内置组件); osnove, ki jih je mogoče ponovno uporabiti, prednostno ponovno uporabite ali razširite.
- Najprej v [skupini komponent](../../site/compGroup.js) registrirajte ime. V korenu repozitorija izvedite `bun new motionCurve`, da ustvarite komponento s čistim skriptom v obliki lowerCamelCase. Generator ustvari le `_.js` in `i18n/zh/README.md`. Zamenjajte vzorčno funkcijo, ločeno pa preverite samostojni uvoz in dejanskega klicatelja. Za primer si oglejte [ease](../../ui/ease/) in [textSegment](../../ui/textSegment/).
- Komponente z slogi in demo prikazi uporabljajo imenovanje v obliki PascalCase; izvedite naslednji ukaz, da generirate celoten imenik.

```sh
bun new Alert
```

- Dogovorenosti o strukturi imenikov:
  - `ui/<Comp>/_.js`: glavni vstopni modul komponente
  - `ui/<Comp>/_.styl`: slogi komponente
  - `ui/<Comp>/demo/`: samostojen vstopni modul za predogled in demo vnosni `demo/i18n/zh/_.nt` (`dl`/`pub` in `add` samodejno ignorirajo)
  - `ui/<Comp>/i18n/zh/_.nt`: kitajski vnosni komponente (vključite le besedila, ki jih komponenta dejansko uporablja)
  - `ui/<Comp>/i18n/zh/README.md`: kitajski opisni dokument komponente
  - `ui/<Comp>/svg/`: SVG ikone za lastno uporabo komponente (ustvarite po potrebi)

## 3. Pisanje logike komponente (`ui/<Comp>/_.js`)

- Pred razvojem preberite [Predpise za JS kodo](../../skill/js.md) (čiste funkcije brez `class`, puščične funkcije, združene `const` izjave, spremenljivke seznamov se končajo z `_li`, angleški komentarji).
- Vozlišča, poizvedbe in čiščenje se poenoteno uvažajo kot izvirni gradniki iz [dom](../../ui/dom/) (`../dom/_.js`):
  - Kontejnerji in oznake: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Operacije in poizvedbe: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Dogodki in razreševanje: `$on`, `$esc`, `$root`, `$un` (združi več funkcij za razreševanje in zagotovi idempotentno čiščenje), `$unPush` (zbere samo izbirne ročaje za razreševanje tipa funkcije)
- Neposredno klicanje `document.createElement` je prepovedano; pri čiščenju ali zamenjavi podvozlov dinamičnih seznamov uporabite `$rm` ali `$clear`, ne zanašajte se na `.textContent = ''`, da bo vedenje enako v brskalnikih in v testnem okolju brez glave.
- Komponenta ne sme neposredno pošiljati poslovnih zahtevkov. Obvezna vmesnika se preneseta po položaju v `init(load, submit)`, povratni klici iste izbirne funkcionalnosti pa se po položaju prenesijo enkrat skupaj v `setXxx(a, b, c)`; registracija in odjava potekata za celo skupino. Demo ponuja lokalne podatke, uradna stran pa sama vstavi povratne klice zahtevkov. Celoten primer si oglejte v [Vodniku za razvoj komponent](../../skill/webc.md).
- Komponente, ki sprejemajo zunanje sezname ali oznake, morajo podpirati nalagalnik `(lang) => ...` ali zagotavljati ročaje za posodobitev na mestu, kot sta `init(title, item_li)`. Samostojno stanje se posodablja prek `setActive`, da se ob preklopu jezika spremembe sinhronizirajo brez osveževanja in se ohrani uporabnikovo interaktivno stanje (podrobnosti so v [smernicah za večjezičnost in dokumentacijo](./i18n.md)).
- Medkomponentne odvisnosti neposredno uvožite s relativno potjo (npr. `import '../Btn/_.js'` ali `import scrollHide from '../scrollHide/_.js'`); [dl.js](../../pkg/cli/src/cmd/dl.js) in `webc add` samodejno rešijo prenesene odvisnosti.

## 4. Pisanje slogov in ikon (`ui/<Comp>/_.styl`)

- Sledite [Predpisom za slogove in seamless oblikovanje](./styl.md); prednostno ponovno uporabite spremenljive žetone iz `Lg` in imena razredov `Btn`/`Badge`, medkomponentni `@import` je prepovedan.

## 5. Pisanje samostojnih demo in dokumentacije

- Predpise za demo glejte v [Vodniku za demo in odpravo napak](./demo.md), predpise za vnosni in README pa v [Predpisih za večjezičnost in dokumentacijo](./i18n.md).

## 6. Testiranje in vizualna sprejemka

1. V [ui.component.test.js](../../test/ui.component.test.js) dopolnite enotske teste za nove komponente; ob dodajanju ali odstranjevanju v imeniku `ui/` ali spremembah odvisnosti med komponentami hkrati posodobite [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) in [cli.test.js](../../test/cli.test.js).
2. Izvedite `bun test` za preverjanje delovanja komponente, dvostopenjske gradnje (`dl` -> `pub`), namestitve odvisnosti z `add` in gradnje predstavitvene strani.
3. Izvedite `bun dev <Comp>` in `bun dev`, nato v brskalniku odprite `http://127.0.0.1:3000` ter preverite namizno (`1280x800`) in mobilno (`390x844`) različico.

## 7. Ponovni pregled in večjezično prevajanje

- V skladu s [smernicami za JS-kodo](../../skill/js.md) in [smernicami za slog ter skladno oblikovanje](./styl.md) ponovno preverite podvojeno kodo in neskladja med imeni razredov.
- Ko so kitajska dokumentacija in izrazi dokončno potrjeni, izvedite `bun run tran`, da sinhronizirano ustvarite različice v preostalih jezikih.
