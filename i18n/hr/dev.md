# Tijek razvoja komponenti

Arhitektura komponenti s ponovnom upotrebom u četiri sloja i zatvoreni krug razvoja.

## 1. Slojevi i ponovna upotreba zajedničkog koda

- Platformski primitivni sloj [pkg/](../../pkg/): pohranjuje kompilator, runtime primitive i alate za izgradnju, ne sadrži vizualne teme ni poslovnu logiku
- Sloj čistih JS alata (`ui/<name>/`, nazivi u malom kamiljem zapisu, primjerice [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)): pohranjuje ponašanja i alate isključivo u JS-u koje se ponovno koriste među komponentama; ne sadrži `_.styl` ni `demo/`, može kao ravnopravni modul sudjelovati u `webc add` i pojedinačnom uvoženju putem CDN-a, a na demonstracijskoj stranici svrstava se prema namjeni u kategorije poput „Čisti skripti" ili „Zahtjevi i rutiranje"
- Sloj komponenti osnovnog stila (klasa `style`, naziv u PascalCase): npr. [Lg](../../ui/Lg/) (dizajnerski tokeni i stakleni materijal), [Bg](../../ui/Bg/) (pozadina platna bez spojeva), [Btn](../../ui/Btn/) (ujednačen sustav gumba), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); `_.js` ne izvozi nikakav JS, već samo uvozi vlastiti `_.styl` i komponente osnovnog stila radi sporednih učinaka
- Sloj interakcijskih i sadržajnih komponenti (`ui` klasa, PascalCase): ponovna upotreba temeljnih styling komponenti i čistih JS modula alata, izvoz čistih funkcijskih sučelja za montažu s povratkom rukočeta za demontažu ili skupa za kontrolu (kod trojki s više rukočeta `unmount` ide na kraj, za 4 i više stavki vraća se imenovan objekt)
- Sloj sklapanja demo stranice [site/](../../site/): zadržava konfiguraciju stranice [site.nt](../../site/site.nt), Pug okvire i ulazne skripte, opće interakcije, primitive i raspored se potpuno preselju u `ui/` ili `pkg/`
- Zajednički demonstracijski raspored [ui/_demo/](../../ui/_demo/): direktorij s prefiksom `_` služi za ponovnu uporabu funkcija za generiranje primjera podataka i javnih stilova rasporeda u `demo/` komponenti (npr. `.DemoRow`, `.DemoCol`, `.DemoMsg`); postupci kompilacije i distribucije automatski zanemaruju direktorije s prefiksom donje crte

## 2. Scaffold i planiranje direktorija

- Prije stvaranja nove komponente prvo pregledajte postojeće komponente u [ui/](../../ui/) i [Indeks komponenti](./README.md#内置组件), temeljne mogućnosti koje se mogu ponovno koristiti daju prednost ponovnoj upotrebi ili proširenju.
- Prvo registrirajte naziv u [grupi komponenti](../../site/compGroup.js). U korijenskom direktoriju repozitorija pokrenite `bun new motionCurve` za kreiranje camelCase komponente čiste skripte. Scaffold generira samo `_.js` i `i18n/zh/README.md`. Zamijenite primjer funkcije i zasebno provjerite samostalni uvoz i stvarne pozivnike. Za referenciju pogledajte [ease](../../ui/ease/) i [textSegment](../../ui/textSegment/).
- Komponente sa stilovima i demonstracijama koriste PascalCase imenovanje; pokrenite sljedeću naredbu za generiranje kompletnog direktorija.

```sh
bun new Alert
```

- Konvencije strukture direktorija:
  - `ui/<Comp>/_.js`: glavni ulaz komponente
  - `ui/<Comp>/_.styl`: stilovi komponente
  - `ui/<Comp>/demo/`: neovisni ulaz za pregled i demo termini u `demo/i18n/zh/_.nt` (`dl`/`pub` i `add` automatski se ignoriraju)
  - `ui/<Comp>/i18n/zh/_.nt`: kineski termini komponente (samo tekstovi koje koristi sama komponenta)
  - `ui/<Comp>/i18n/zh/README.md`: kineska dokumentacijska opisa komponente
  - `ui/<Comp>/svg/`: SVG ikonice za vlastitu upotrebu komponente (kreiraju se po potrebi)

## 3. Pisanje logike komponente (`ui/<Comp>/_.js`)

- Prije razvoja pročitajte [JS kodeks](../../skill/js.md) (čiste funkcije bez `class`, streličaste funkcije, spajene `const` deklaracije, varijable lista završavaju s `_li`, komentari na engleskom).
- Čvorovi, upiti i čišćenje ujednačeno se uvoze iz [dom](../../ui/dom/) (`../dom/_.js`):
  - Kontejneri i oznake: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Operacije i upiti: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Događaji i uklanjanje: `$on`, `$esc`, `$root`, `$un` (agregira više funkcija za uklanjanje i jamči idempotentno čišćenje), `$unPush` (prikuplja samo opcionalne ručke za uklanjanje tipa funkcija)
- Zabranjeno je izravno pozivati `document.createElement`; prilikom čišćenja ili zamjene podčvorova dinamičke liste koristite `$rm` ili `$clear`, ne oslanjajte se na `.textContent = ''`, osigurajte dosljedno ponašanje u pregledniku i headless testnom okruženju.
- Komponente ne smiju izravno slati poslovne zahtjeve. Obavezni interfejsi prenose se prema položaju u `init(load, submit)`, a povratni pozivi iste opcionalne funkcije prenose se prema položaju u jednom pozivu u `setXxx(a, b, c)`, čime se registrira i poništava registracija cijele skupine. Demonstracija pruža lokalne podatke, dok službena stranica sama ubrizgava povratne pozive zahtjeva. Potpuni primjer nalazi se u [Vodiču za razvoj komponenti](../../skill/webc.md).
- Komponente koje prihvaćaju vanjske popise ili oznake moraju podržavati učitavač u obliku `(lang) => ...` ili pružiti rukovatelje za ažuriranje na licu mjesta poput `init(title, item_li)`. Neovisno stanje ažurira se putem `setActive`, čime se pri promjeni jezika promjene sinhroniziraju bez osvježavanja, a stanje korisničke interakcije ostaje očuvano (detaljnije u [Specifikaciji za više jezika i dokumentaciju](./i18n.md)).
- Međukomponentne ovisnosti uvoze se izravno relativnim putanjama (npr. `import '../Btn/_.js'` ili `import scrollHide from '../scrollHide/_.js'`), [dl.js](../../pkg/cli/src/cmd/dl.js) i `webc add` automatski rješavaju tranzitivne ovisnosti.

## 4. Pisanje stilova i ikonica (`ui/<Comp>/_.styl`)

- Pratite [Standardi stilova i bešavnog dizajna](./styl.md), prioritetno koristite varijable i oznake iz `Lg` te nazive klasa `Btn`/`Badge`, zabranjen je `@import` između komponenti.

## 5. Pisanje neovisne demonstracije i dokumentacije

- Standarde demonstracije vidite u [Vodič za demonstraciju i debug](./demo.md), standarde za termine i README u [Višejezičnost i dokumentacijski standardi](./i18n.md).

## 6. Testiranje i vizualna provjera

1. Dopunite jedinične testove novih komponenti u [ui.component.test.js](../../test/ui.component.test.js); u slučaju dodavanja ili uklanjanja u direktoriju `ui/` ili promjene ovisnosti između komponenti, istovremeno ažurirajte [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) i [cli.test.js](../../test/cli.test.js).
2. Pokrenite `bun test` kako biste potvrdili ponašanje komponenti, dvokoračni proces izgradnje (`dl` -> `pub`), instalaciju ovisnosti `add` te izgradnju web-lokalne za prikaz.
3. Pokrenite `bun dev <Comp>` i `bun dev`, otvorite `http://127.0.0.1:3000` u pregledniku i provjerite rad na desktopu (`1280x800`) i mobilnoj (`390x844`).

## 7. Pregled i višejezični prijevodi

- Pregledajte u skladu s [konvencijama za JS kod](../../skill/js.md) i [konvencijama za stil i besšavni dizajn](./styl.md), te provjerite dupliranje koda i sukobe naziva klasa.
- Nakon potvrde konačnih verzija kineske dokumentacije i pojmovnika, pokrenite `bun run tran` za sinhrono generiranje verzija u ostalim jezicima.
