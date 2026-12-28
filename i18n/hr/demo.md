# Vodič za pisanje i debugiranje demonstracija

svaka je komponenta u `ui/<Comp>/demo/` samostalna i neovisna s vlastitim pregledom, bez backend ovisnosti i prilagodbe za više jezika, što olakšava zasebno debugiranje i automatizirano prihvaćanje putem preglednika.

## 1. Pravila za pisanje demonstracija (`ui/<Comp>/demo/`)

- Ulazna datoteka `demo/_.js` izlučuje čistu funkciju `(dom) => unmount` koja pri uklanjanju upotrijebi `$unRoot(wrap, [...])` za čišćenje komponente, pretplate na `i18n` i čvorova DOM-a.
- Tekstualni sadržaj demonstracije piše se u `demo/i18n/zh/_.nt` i ažurira se na licu mjesta putem `$i18n` (zabranjeno je tvrdo kodiranje nizova prirodnog jezika, kao i prekomjerna uporaba `_.nt` iz same komponente kada ne postoji `demo/i18n/`).
- Za raspored općih kontejnera prvenstveno se ponovno koristi [ui/_demo](../../ui/_demo/_.js) (poput `DemoRow`, `DemoCol` i `DemoMsg`); posebni stilovi za demonstraciju komponente pišu se u `demo/_.styl` (zabranjeno je vraćati razmake, pozadine ili okvire namijenjene prikazu natrag u `_.styl` same komponente).
- Zabranjeno je u `demo/_.styl` pisati `@import '../_.styl'` ili izvršavati `@import` između komponenti; komponenta koja se demonstrira i njezine ovisnosti uvoze se putem JS `import`.
- Prikazom simuliranih podataka prikazuju se ključna stanja i tipične interakcije, uz izbjegavanje ponavljanih i suvišnih elemenata:
  - U demou nemoj ponavljati nazive komponenata, dulje opise niti gumb za promjenu jezika 「kineski / engleski」
  - Na vrhu stranice već je integrirana [I18n](../../ui/I18n/); pri debugiranju pojedinačne komponente naredbom `bun dev <Comp>`, [dev.js](../../pkg/cli/src/cmd/dev.js) automatski u gornjem desnom kutu montira globalni prekidač jezika.
  - Komponente tipa modalnih prozora (poput [Box](../../ui/Box/)) pokreću se klikom na gumb; ne smiju se automatski otvoriti pri montiranju i zakloniti cijelu stranicu.

## 2. Lokalne naredbe za debugiranje

- Pokrenite pregled cijele biblioteke (pri dodavanju ili izmjeni komponenti i stavki u `ui/` indeks se automatski ponovno izrađuje, a promjene se vruće ažuriraju):

```sh
bun dev
```

- Pokrenite izolirani pregled pojedinačne komponente (podržani su HMR i vruće ažuriranje stavki):

```sh
bun dev Copy
```

- U pregledniku uvijek posjetite `http://127.0.0.1:3000` (upotrijebite `127.0.0.1`, a ne `localhost`).

## 3. Popis provjera za prihvaćanje u pregledniku

- Provjerite da u konzoli i mrežnim zahtjevima nema 4xx/5xx pogrešaka ni iznimki skripta.
- Nema vodoravnog pomicanja niti prekoračenja ni na stolnom računalu (`1280x800`) ni na mobilnom uređaju (`390x844`).
- Pri prebacivanju između različitih jezika (poput kineskog, engleskog, japanskog i arapskog RTL-a) naslov demonstracije, gumbi i tekst stanja ažuriraju se na licu mjesta.
- Kartice, padajući izbori, otvaranje prozora, zatvaranje tipkama Esc ili preklopnim slojem, povratne informacije o kopiranju, filtriranje pretrage i navigacija tipkovnicom trebaju se ispravno pokretati.
- Rubovi kartica, polja za unos, okvira za kod i ikoničnih gumba trebaju biti poravnati, bez prelijevanja teksta u novi redak.
