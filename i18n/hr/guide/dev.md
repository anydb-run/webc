# Proces razvoja komponenti

Arhitektura komponenti s četiri razine ponovne uporabe i zatvoreni krug razvoja.

## 1. Razvrstavanje na razine i ponovna uporaba zajedničkog koda

- Razina platformskih primitiva [pkg/](../../../pkg/): pohranjuje primitive kompilatora, runtimea i alate za izgradnju; ne sadrži vizualne teme ni poslovnu logiku
- Razina alata u čistom JS-u (`ui/<name>/`, s imenima u malom camelCaseu, primjerice [dom](../../../ui/dom/), [key](../../../ui/key/), [lazyMount](../../../ui/lazyMount/), [link](../../../ui/link/), [outTap](../../../ui/outTap/), [router](../../../ui/router/), [rx](../../../ui/rx/), [scrollHide](../../../ui/scrollHide/), [scrollSpy](../../../ui/scrollSpy/), [store](../../../ui/store/)): pohranjuje ponašanja i alatnu logiku u čistom JS-u koja se ponovno koriste među komponentama; ne sadrži `_.styl` ni `demo/`, može se koristiti kao prvorazredni modul u `webc add` i uvozu kao pojedinačne CDN datoteke te se na prikaznoj stranici svrstava prema namjeni u kategorije poput „Čisti skripti" ili „Zahtjevi i rutiranje"
- Razina komponenti s osnovnim stilovima (klase `style`, s imenima u velikom CamelCaseu): primjerice [Lg](../../../ui/Lg/) (dizajnerski tokeni i staklasti materijal), [Bg](../../../ui/Bg/) (pozadina platna bez spojeva), [Btn](../../../ui/Btn/) (ujednačen sustav gumba), [Badge](../../../ui/Badge/), [DocGrid](../../../ui/DocGrid/), [Load](../../../ui/Load/); `_.js` ne izvozi nikakav JS, već samo uvozi vlastiti `_.styl` i komponente s osnovnim stilovima radi nuspojava
- Razina interaktivnih komponenti i komponenti s sadržajem (klase `ui`, s imenima u velikom CamelCaseu): ponovno koriste komponente s osnovnim stilovima i module alata u čistom JS-u te izvoze sučelja za pričvršćivanje na temelju čistih funkcija, vraćajući rukohvate za uklanjanje ili skup kontrola (ako je više rukohvata u tuplu, `unmount` stavlja se na kraj; pri 4 ili više stavki vraća se objekt s imenovanim svojstvima)
- Razina sastavljanja prikazne stranice [site/](../../../site/): zadržava konfiguraciju stranice [site.nt](../../../site/site.nt), Pug okvire i ulazne skripte, dok se sva opća interakcija, primitivi i raspored prenose u `ui/` ili `pkg/`
- Zajednički prikazni raspored [ui/_demo/](../../../ui/_demo/): direktoriji s prefiksom `_` koriste se za funkcije generiranja primjera podataka i zajedničke stilove rasporeda koje ponovno koriste `demo/` direktoriji komponenti (primjerice `.DemoRow`, `.DemoCol` i `.DemoMsg`); procesi kompilacije i distribucije automatski zanemaruju direktorije s prefiksom donje crte

## 2. Okvir za izradu i planiranje direktorija

- Prije stvaranja novog elementa provjerite postojeće komponente u [ui/](../../../ui/) i [Brzi pregled komponenti](../../../skill/ls.md); osnovne mogućnosti koje se mogu ponovno upotrijebiti prvo ponovno upotrijebite ili proširite.
- Okvir automatski ažurira [grupe komponenti](../../../site/compGroup.js). Alati s imenima u malom camelCaseu svrstavaju se u `cat_js`, a komponente s imenima u velikom CamelCaseu u `cat_ui`; postojeću grupu možete zadati i pomoću `--cat`. U korijenu spremišta pokrenite `bun new motionCurve` za stvaranje komponente s čistim skriptama i imenom u malom camelCaseu. Okvir generira samo `_.js` i `i18n/zh/README.md`. Zamijenite primjerne funkcije i zasebno provjerite samostalan uvoz te stvarne pozive. Kao referencu koristite [ease](../../../ui/ease/) i [textSegment](../../../ui/textSegment/).
- Komponente sa stilovima i prikazom koriste imena u velikom CamelCaseu; pokrenite sljedeću naredbu za stvaranje potpunog direktorija.

```sh
bun new Alert
```

- Konvencije strukture direktorija:
  - `ui/<Comp>/_.js`: glavni ulaz komponente
  - `ui/<Comp>/_.styl`: stilovi komponente
  - `ui/<Comp>/demo/`: ulaz za samostalno predviđanje i stavke prikaza `demo/i18n/zh/_.nt` (`dl`/`pub` i `add` automatski se zanemaruju)
  - `ui/<Comp>/i18n/zh/_.nt`: kineske stavke komponente (samo tekst koji koristi sama komponenta)
  - `ui/<Comp>/i18n/zh/README.md`: kineska dokumentacija komponente
  - `ui/<Comp>/svg/`: SVG ikone koje komponenta koristi (stvaraju se po potrebi)

## 3. Pisanje logike komponente (`ui/<Comp>/_.js`)

- Prije razvoja pročitajte [Smjernice za JS kod](../../../skill/js.md) (čiste funkcije bez `class`, streličaste funkcije, spajanje deklaracija `const`, varijable s popisima koje završavaju s `_li` i komentari na engleskom).
- Primitive za čvorove, upite i čišćenje uvozite isključivo iz [dom](../../../ui/dom/) (`../dom/_.js`):
  - Kontejneri i oznake: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Operacije i upiti: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Događaji i uklanjanje: `$on`, `$esc`, `$root`, `$un` (objedinjuje više funkcija za uklanjanje i jamči idempotentno čišćenje), `$unPush` (prikuplja samo rukohvate za uklanjanje tipa funkcija)
- Nije dopušteno izravno pozivati `document.createElement`; pri čišćenju ili zamjeni dinamičkih podčvorova popisa upotrijebite `$rm` ili `$clear` i nemojte se oslanjati na `.textContent = ''`, kako biste osigurali jednako ponašanje u pregledniku i okruženjima za testiranje bez preglednika.
- Komponente ne smiju izravno slati poslovne zahtjeve. Obavezne interfejske funkcije prenose se prema položaju u `init(load, submit)`, a povratne funkcije iste opcionalne funkcije jednom se prenose prema položaju u `setXxx(a, b, c)` radi cjelovitog registriranja i odjavljivanja. Za prikaz se koriste lokalni podaci, dok službena stranica sama ubrizgava povratne funkcije za zahtjeve. Potpuni primjer nalazi se u [Vodiču za razvoj komponenti](../../../skill/webc.md).
- Komponente koje prihvaćaju vanjske liste ili oznake moraju podržavati učitavač `(lang) => ...` ili pružati rukovatelje za ažuriranje na licu mjesta poput `init(title, item_li)`. Neovisno stanje ažurira se putem `setActive` kako bi se prilikom promjene jezika osigurale sinhronizirane promjene bez osvježavanja te očuvanje stanja korisničke interakcije (detaljnije u [Smjernicama za više jezika i dokumentaciju](./i18n.md)).
- Ovisnosti između komponenti izravno se uvoze relativnim putanjama (primjerice `import '../Btn/_.js'` ili `import scrollHide from '../scrollHide/_.js'`), a [dl.js](../../../pkg/cli/src/cmd/dl.js) i `webc add` automatski će analizirati i prenijeti ovisnosti.

## 4. Izrada stilova i ikona (`ui/<Comp>/_.styl`)

- Slijedite [Smjernice za stilove i neprimjetan dizajn](./styl.md), prvenstveno ponovno koristite varijable tokene `Lg` te klase `Btn`/`Badge`, a zabranjen je `@import` između komponenti.

## 5. Izrada zasebnih demonstracija i dokumentacije

- Smjernice za demonstracije navedene su u [Vodiču za demonstracije i otklanjanje pogrešaka](./demo.md), a smjernice za pojmove i README u [Smjernicama za više jezika i dokumentaciju](./i18n.md).

## 6. Testiranje i vizualna provjera

1. U [ui.component.test.js](../../../test/ui.component.test.js) dodajte jedinične testove za novu komponentu; pri dodavanju ili brisanju datoteka u direktoriju `ui/` ili promjenama ovisnosti između komponenti istodobno ažurirajte [site.test.js](../../../test/site.test.js), [dist.test.js](../../../test/dist.test.js) i [cli.test.js](../../../test/cli.test.js).
2. Pokrenite `bun test` kako biste provjerili ponašanje komponente, dvostupanjsku izgradnju (`dl` -> `pub`), instalaciju ovisnosti putem `add` te izgradnju prezentacijske stranice.
3. Pokrenite `bun dev <Comp>` i `bun dev`, zatim u pregledniku otvorite `http://127.0.0.1:3000` i provjerite prikaz na stolnom računalu (`1280x800`) te mobilnom uređaju (`390x844`).

## 7. Ponovna provjera i prevođenje na više jezika

- U usporedbi sa [Smjernicama za JS kod](../../../skill/js.md) i [Smjernicama za stilove i neprimjetan dizajn](./styl.md) ponovno provjerite duplikate koda i sukobe klasa.
- Nakon što se kineska dokumentacija i pojmovi potvrde kao konačni, pokrenite `bun run tran` kako biste sinhronizirano generirali verzije na ostalim jezicima.
