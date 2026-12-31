# Vodič za pisanje i debugiranje demonstracija

Svaka komponenta ima samostalan i neovisan pregled u `ui/<Comp>/demo/`, bez potrebe za backendom i s prilagodbom za više jezika, što olakšava zasebno debugiranje i automatizirani prijem u pregledniku.

## 1. Pravila za pisanje demonstracija (`ui/<Comp>/demo/`)

- Ulazna datoteka `demo/_.js` izvozi čistu funkciju `(dom) => unmount`; pri ukidanju pomoću `$unRoot(wrap, [...])` očistite komponentu, pretplatu na `i18n` i čvorove DOM-a.
- Tekstualni sadržaj demonstracije piše se u `demo/i18n/zh/_.nt` i ažurira se na licu mjesta putem `$i18n` (zabranjeno je hardkodiranje nizova u prirodnim jezicima, kao i prekogranično ponovno korištenje datoteke `_.nt` iz same komponente kada ne postoji `demo/i18n/`).
- Za raspored općih kontejnera prvenstveno ponovno koristite [ui/_demo](../../../ui/_demo/_.js) (poput `DemoRow`, `DemoCol` i `DemoMsg`); specifične stilove za demonstraciju komponente pišite u `demo/_.styl` (zabranjeno je vraćanje razmaka, pozadine ili okvira namijenjenih prikazu u datoteku `_.styl` same komponente).
- Zabranjeno je pisanje `@import '../_.styl'` ili prekograničnog `@import` u `demo/_.styl`; komponenta koja se demonstrira i njezine ovisnosti uvoze se putem JS `import`.
- Prikazujte ključna stanja i tipične interakcije pomoću simuliranih podataka te izbjegavajte ponavljane i suvišne elemente:
  - Ne ponavljajte naziv komponente, duge opise ni gumb za prebacivanje jezika „kineski / engleski" u demo.
  - Na vrhu stranice za prikaz već je integrirana [I18n](../../../ui/I18n/); pri debugiranju pojedinačne komponente naredbom `bun dev <Comp>`, [dev.js](../../../pkg/cli/src/cmd/dev.js) automatski će u gornjem desnom kutu montirati globalni prekidač jezika.
  - Komponente tipa modalnog prozora (poput [Box](../../../ui/Box/)) pokreću se klikom na gumb; nemojte ih automatski prikazivati pri montiranju jer bi zaklonile cijelu stranicu.

## 2. Naredbe za lokalno debugiranje

- Pokrenite pregled cijele biblioteke (pri dodavanju ili izmjeni komponenti i stavki u `ui/` indeks se automatski ponovno izrađuje, a promjene se vruće ažuriraju):

```sh
bun dev
```

- Pokrenite izolirani pregled pojedinačne komponente (podržani su HMR i vruće ažuriranje stavki):

```sh
bun dev Copy
```

- U pregledniku uvijek pristupite adresi `http://127.0.0.1:3000` (upotrijebite `127.0.0.1`, a ne `localhost`).

## 3. Popis provjera za prijem u pregledniku

- Provjerite da u konzoli i mrežnim zahtjevima nema pogrešaka 4xx/5xx niti iznimki skripti.
- Nema horizontalnog pomicanja niti prekoračenja ni na stolnom računalu (`1280x800`) ni na mobilnom uređaju (`390x844`).
- Pri prebacivanju između različitih jezika (poput kineskog / engleskog / japanskog / arapskog s desno na lijevo) naslov demonstracije, gumbi i tekstovi stanja ažuriraju se na licu mjesta u istom trenutku.
- Kartice, padajući izbori, otvaranje prozora, zatvaranje tipkama Esc ili preklopnim slojem, povratne informacije o kopiranju, filtriranje pretragom i navigacija tipkovnicom trebaju se ispravno pokretati.
- Rubovi kartica, polja za unos, okvira za kod i ikoničnih gumba trebaju biti poravnati, bez prelijevanja teksta u novi redak zbog stiskanja.
