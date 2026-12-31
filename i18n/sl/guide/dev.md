# Postopek razvoja komponent

Štirinadstropna arhitektura komponent za ponovno uporabo in sklenjen razvojni cikel.

## 1. Razdelitev na plasti in ponovna uporaba skupne kode

- Plast platformnih primitivov [pkg/](../../../pkg/): vsebuje prevajalnik, runtime-primitive in gradbena orodja; ne vsebuje vizualnih tem ali poslovne logike
- Plast orodij v čistem JS-ju (`ui/<name>/`, z imeni v lowerCamelCase, npr. [dom](../../../ui/dom/), [key](../../../ui/key/), [lazyMount](../../../ui/lazyMount/), [link](../../../ui/link/), [outTap](../../../ui/outTap/), [router](../../../ui/router/), [rx](../../../ui/rx/), [scrollHide](../../../ui/scrollHide/), [scrollSpy](../../../ui/scrollSpy/), [store](../../../ui/store/)): vsebuje vedenjske funkcije in orodja v čistem JS-ju, ki se ponovno uporabljajo med komponentami; ne vsebuje datotek `_.styl` ali mape `demo/`; lahko kot polnopravni modul sodeluje pri `webc add` in uvozu posamezne datoteke prek CDN-ja; na predstavitvenem mestu se glede na namensko uporabo razvršča v kategorije, kot sta »čisti skripti« oziroma »zahtevki in usmerjanje«
- Plast osnovnih slogovnih komponent (razred `style`, z imeni v PascalCase): npr. [Lg](../../../ui/Lg/) (zasnovni žetoni in steklasti materiali), [Bg](../../../ui/Bg/) (neprekinjeno platno v ozadju), [Btn](../../../ui/Btn/) (poenoten sistem gumbov), [Badge](../../../ui/Badge/), [DocGrid](../../../ui/DocGrid/), [Load](../../../ui/Load/); `_.js` nima nobenih JS izvozov, temveč zgolj uvaža lastno datoteko `_.styl` in osnovne slogovne komponente kot stranske učinke
- Plast interaktivnih in vsebinskih komponent (razred `ui`, z imeni v PascalCase): ponovno uporabljajo osnovne slogovne komponente in moduli v čistem JS-ju, izvažajo vmesnik za priklop čistih funkcij ter vrnejo ročaj za odstranitev ali zbirko kontrolnih elementov (v večročajnih n-kah se `unmount` postavi nazadnje; pri štirih ali več elementih se vrne objekt z imenovanimi lastnostmi)
- Plast sestavljanja predstavitvenega mesta [site/](../../../site/): ohranja konfiguracijo strani [site.nt](../../../site/site.nt), ogrodje v Pug-u in vhodne skripte; vse splošne interakcije, primitive in postavitev se prenesejo v `ui/` ali `pkg/`
- Skupna predstavitvena postavitev [ui/_demo/](../../../ui/_demo/): imenik s predpono `_` se uporablja za funkcije za ustvarjanje podatkov za predstavitve in skupne slogovne postavitve, ki jih ponovno uporabljajo komponente v `demo/` (npr. `.DemoRow`, `.DemoCol`, `.DemoMsg`); postopka kompilacije in distribucije imenike s predpono podčrtaj avtomatsko prezreta

## 2. Scaffold in načrtovanje mape

- Preden ustvarite novo komponento, si oglejte že obstoječe komponente v [ui/](../../../ui/) in [hitri pregled komponent](../../../skill/ls.md); osnovne zmogljivosti, ki jih je mogoče ponovno uporabiti, naj bodo prednostno ponovno uporabljene ali razširjene.
- Scaffold samodejno posodablja [skupine komponent](../../../site/compGroup.js). Orodja z imeni v lowerCamelCase se uvrstijo v `cat_js`, komponente z imeni v PascalCase pa v `cat_ui`; lahko pa z `--cat` določite že obstoječo skupino. V korenu repozitorija zaženite `bun new motionCurve`, da ustvarite komponento s čistim skriptom in imenom v lowerCamelCase. Scaffold ustvari samo datoteki `_.js` in `i18n/zh/README.md`. Nadomestite zgledne funkcije ter ločeno preverite neodvisen uvoz in dejansko klicanje. Za zgled si oglejte [ease](../../../ui/ease/) in [textSegment](../../../ui/textSegment/).
- Komponente s slogom in predstavitvijo uporabljajo imena v PascalCase; zaženite naslednji ukaz za ustvarjanje celotne mape.

```sh
bun new Alert
```

- Konvencije o strukturi mape:
  - `ui/<Comp>/_.js`: glavni vhod komponente
  - `ui/<Comp>/_.styl`: slogi komponente
  - `ui/<Comp>/demo/`: vhod za neodvisen ogled in predstavitveni vnos `demo/i18n/zh/_.nt` (`dl`/`pub` in `add` se samodejno prezreta)
  - `ui/<Comp>/i18n/zh/_.nt`: kitajski vnos komponente (vsebuje samo besedilo, ki ga uporablja sama komponenta)
  - `ui/<Comp>/i18n/zh/README.md`: kitajska dokumentacija komponente
  - `ui/<Comp>/svg/`: lastne ikone SVG komponente (ustvari po potrebi)

## 3. Pisanje logike komponente (`ui/<Comp>/_.js`)

- Pred razvojem preberite [smernice za JS-kodo](../../../skill/js.md) (čiste funkcije brez `class`, puščične funkcije, združevanje deklaracij `const`, spremenljivke s seznamom, katerih imena se končajo z `_li`, ter komentarji v angleščini).
- Primitive za vozlišča, iskanje in čiščenje enotno uvažajte iz [dom](../../../ui/dom/) (`../dom/_.js`):
  - Storži in oznake: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Operacije in iskanje: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Dogodki in odstranjevanje: `$on`, `$esc`, `$root`, `$un` (združuje več funkcij za odstranitev in zagotavlja idempotentno čiščenje), `$unPush` (zbira le voljne ročaje za odstranitev vrste funkcija)
- Neposredni klici `document.createElement` so prepovedani. Pri čiščenju ali zamenjavi podvozlišč dinamičnih seznamov uporabite `$rm` ali `$clear` in se ne zanašajte na `.textContent = ''`, da bi zagotovili enako obnašanje v brskalnikih in v brezglavem testnem okolju.
- Komponente ne smejo neposredno pošiljati poslovnih zahtevkov. Obvezne vmesnike se po položaju prenese v `init(load, submit)`; povratni klici za isto neobvezno funkcionalnost pa se enkrat po položaju prenese v `setXxx(a, b, c)`, pri čemer se celotna skupina registrira in odregistrira. Predstavitve uporabljajo lokalne podatke, v proizvodnem mestu pa se povratni klici za zahtevke vbrizgajo samostojno. Celoten zgled je na voljo v [vodniku za razvoj komponent](../../../skill/webc.md).
- Komponente, ki sprejemajo zunanje sezname ali oznake, morajo podpirati nalagalnik `(lang) => ...` ali zagotavljati ročaje za posodobitev na mestu, kot sta `init(title, item_li)`. Samostojno stanje se posodablja prek `setActive`, da se ob preklopu jezika spremembe sinhronizirajo brez osveževanja in ohranijo uporabnikove interakcijske države (podrobnosti glejte v [smernicah za večjezičnost in dokumentacijo](./i18n.md)).
- Odvisnosti med komponentami se neposredno uvažajo z relativnimi potmi (na primer `import '../Btn/_.js'` ali `import scrollHide from '../scrollHide/_.js'`). [dl.js](../../../pkg/cli/src/cmd/dl.js) in `webc add` bosta samodejno razrešila prenesene odvisnosti.

## 4. Pisanje slogov in ikon (`ui/<Comp>/_.styl`)

- Upoštevajte [smernice za slog in brezšivno oblikovanje](./styl.md), prednostno ponovno uporabljajte spremenljivke `Lg` ter razrede `Btn`/`Badge`, prepovedan pa je `@import` med komponentami.

## 5. Pisanje samostojne demonstracije in dokumentacije

- Smernice za demonstracije so navedene v [priročniku za demonstracije in odpravljanje napak](./demo.md), smernice za vnose in README pa v [smernicah za večjezičnost in dokumentacijo](./i18n.md).

## 6. Testiranje in vizualna potrditev

1. V [ui.component.test.js](../../../test/ui.component.test.js) dodajte enote za testiranje nove komponente; ob dodajanju ali odstranjevanju vsebine v imeniku `ui/` oziroma spremembah odvisnosti med komponentami hkrati posodobite [site.test.js](../../../test/site.test.js), [dist.test.js](../../../test/dist.test.js) in [cli.test.js](../../../test/cli.test.js).
2. Zaženite `bun test` za preverjanje delovanja komponente, dvokorakovega postopka izdelave (`dl` -> `pub`), namestitve odvisnosti z `add` in izdelave predstavitvenega mesta.
3. Zaženite `bun dev <Comp>` in `bun dev`, nato v brskalniku odprite `http://127.0.0.1:3000` ter preverite prikaz na namizju (`1280x800`) in mobilni napravi (`390x844`).

## 7. Ponovni pregled in večjezično prevajanje

- V skladu s [smernicami za kodo JS](../../../skill/js.md) in [smernicami za slog in brezšivno oblikovanje](./styl.md) ponovno preverite podvojeno kodo ter spore med razredi.
- Ko sta kitajska dokumentacija in vnosa dokončana, zaženite `bun run tran`, da sinhronizirano ustvarite različice v preostalih jezikih.
