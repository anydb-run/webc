# Tijek razvoja komponenti

Arhitektura komponenti s ponovnom upotrebom u četiri sloja i zatvoreni krug razvoja.

## 1. Slojevi i ponovna upotreba zajedničkog koda

- Sloj platformskih primitiva [pkg/](../../pkg/): sadrži DOM primitive, reaktivnost, kompiler i alate za izgradnju; ne uključuje vizualne teme niti poslovnu logiku
- Sloj čistih JS alata (`ui/<name>/`, camelCase, npr. [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [pjax](../../ui/pjax/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)): sadrži čista JS ponašanja i logiku alata za ponovnu upotrebu između komponenti; ne sadrži `_.styl` ni `demo/`, može sudjelovati kao modul prvog reda u `webc add`, jednodatotečnom CDN uvozu te prikazu u kategoriji 「Čisti JS alati」 na demo stranici
- Sloj komponenti osnovnog stila (klasa `style`, naziv u PascalCase): npr. [Lg](../../ui/Lg/) (dizajnerski tokeni i stakleni materijal), [Bg](../../ui/Bg/) (pozadina platna bez spojeva), [Btn](../../ui/Btn/) (ujednačen sustav gumba), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); `_.js` ne izvozi nikakav JS, već samo uvozi vlastiti `_.styl` i komponente osnovnog stila radi sporednih učinaka
- Sloj interakcijskih i sadržajnih komponenti (`ui` klasa, PascalCase): ponovna upotreba temeljnih styling komponenti i čistih JS modula alata, izvoz čistih funkcijskih sučelja za montažu s povratkom rukočeta za demontažu ili skupa za kontrolu (kod trojki s više rukočeta `unmount` ide na kraj, za 4 i više stavki vraća se imenovan objekt)
- Sloj sklapanja demo stranice [site/](../../site/): zadržava konfiguraciju stranice [site.nt](../../site/site.nt), Pug okvire i ulazne skripte, opće interakcije, primitive i raspored se potpuno preselju u `ui/` ili `pkg/`
- Zajednički demo raspored [ui/_demo/](../../ui/_demo/): direktoriji s prefiksom `_` služe isključivo za ponovnu upotrebu zajedničkih stilova rasporeda u `demo/` komponenti (npr. `.DemoRow`, `.DemoCol`, `.DemoMsg`), procesi kompajliranja i distribucije automatski igniraju direktorije s prefiksom donje crte

## 2. Scaffold i planiranje direktorija

- Prije stvaranja nove komponente prvo pregledajte postojeće komponente u [ui/](../../ui/) i [Indeks komponenti](./README.md#内置组件), temeljne mogućnosti koje se mogu ponovno koristiti daju prednost ponovnoj upotrebi ili proširenju.
- Izvedite naredbu za generiranje okvira direktorija, naziv komponente u PascalCaseu:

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
  - Operacije i upiti: `$txt`, `$cls`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Događaji i demontaža: `$on`, `$esc`, `$root`, `$un` (agregira više funkcija za demontažu i osigurava idempotentno čišćenje)
- Zabranjeno je izravno pozivati `document.createElement`; prilikom čišćenja ili zamjene podčvorova dinamičke liste koristite `$rm` ili `$clear`, ne oslanjajte se na `.textContent = ''`, osigurajte dosljedno ponašanje u pregledniku i headless testnom okruženju.
- Sučelje podataka je odvojeno od pozadinskog sustava, dobivanje podataka i povratne pozive stanja prosljeđuju se putem parametara; komponente koje primaju vanjske liste ili oznake moraju podržavati `(lang) => ...` uvoznači ili pružati rukočeta za in-place ažuriranje poput `setList`/`setLabels`/`setTitle`, osiguravajući sinhronizirane promjene pri promjeni jezika bez osvježavanja te zadržavanje korisničkog interakcijskog stanja (vidi [Višejezičnost i dokumentacijski standardi](./i18n.md)).
- Međukomponentne ovisnosti uvoze se izravno relativnim putanjama (npr. `import '../Btn/_.js'` ili `import scrollHide from '../scrollHide/_.js'`), [dl.js](../../pkg/cli/src/cmd/dl.js) i `webc add` automatski rješavaju tranzitivne ovisnosti.

## 4. Pisanje stilova i ikonica (`ui/<Comp>/_.styl`)

- Pratite [Standardi stilova i bešavnog dizajna](./styl.md), prioritetno koristite varijable i oznake iz `Lg` te nazive klasa `Btn`/`Badge`, zabranjen je `@import` između komponenti.

## 5. Pisanje neovisne demonstracije i dokumentacije

- Standarde demonstracije vidite u [Vodič za demonstraciju i debug](./demo.md), standarde za termine i README u [Višejezičnost i dokumentacijski standardi](./i18n.md).

## 6. Testiranje i vizualna provjera

1. U [ui.components.test.js](../../test/ui.components.test.js) dodajte jedinična testiranja za nove komponente; ako se tiču dodavanja/brisanja u `ui/` direktoriju ili promjena međukomponentnih ovisnosti, sinhronizirano ažurirajte [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) i [cli.test.js](../../test/cli.test.js).
2. Pokrenite `bun test` kako biste potvrdili ponašanje komponenti, dvokoračni proces izgradnje (`dl` -> `pub`), instalaciju ovisnosti `add` te izgradnju web-lokalne za prikaz.
3. Pokrenite `bun dev <Comp>` i `bun dev`, otvorite `http://127.0.0.1:3000` u pregledniku i provjerite rad na desktopu (`1280x800`) i mobilnoj (`390x844`).

## 7. Pregled i višejezični prijevodi

- Pregledajte u skladu s [konvencijama za JS kod](../../skill/js.md) i [konvencijama za stil i besšavni dizajn](./styl.md), te provjerite dupliranje koda i sukobe naziva klasa.
- Nakon potvrde konačnih verzija kineske dokumentacije i pojmovnika, pokrenite `bun run tran` za sinhrono generiranje verzija u ostalim jezicima.
