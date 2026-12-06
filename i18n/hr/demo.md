# Vodič za pisanje i otklanjanje grešaka demo prikaza

Svaka komponenta u `ui/<Comp>/demo/` sadrži samodovoljan, neovisan pregled bez ikakvih pozadinskih preduvjeta, olakšavajući neovisno otklanjanje grešaka i automatizirano testiranje preglednika.

## 1. Pravila za pisanje demo prikaza (`ui/<Comp>/demo/`)

- Ulazna datoteka `demo/_.js` izvozi čistu funkciju `(dom) => unmount` koja pri odmontiranju čisti komponentu i pretplatnje na događaje.
- Stilovi za raspored demo prikaza pišu se u `demo/_.styl`; zabranjeno je obrnuto upisivati razmake, pozadine ili okvire namijenjene prikazu u vlastiti `_.styl` komponente.
- Zabranjeno je u `demo/_.styl` pisati `@import '../_.styl'` ili međukomponentno `@import`; demonstrirane komponente i ovisne komponente uvode se putem JS `import`.
- Koristite simulirane podatke za prikaz ključnih stanja i tipičnih interakcija, izbjegavajte suvišne ponavljajuće elemente:
  - Ne ponavljajte naziv komponente, dugačke opise ni gumb za promjenu jezika 「Kineski / English」 u demo.
  - Prikaz da je gornja traka integrirala [I18n](../../ui/I18n/); pri debugu jedne komponente `bun dev <Comp>`, [dev.js](../../pkg/cli/src/cmd/dev.js) automatski montira globalni jezični prekidač u gornjem desnom kutu.
  - Komponente modalnih prozora (npr. [Box](../../ui/Box/)) pokreću se klikom gumba; neka se ne otvaraju automatski pri montiranju da bi prikrile cijelu stranicu.

## 2. Lokalne zapovijedi za otklanjanje grešaka

- Pokretanje pregleda kompletne biblioteke:

```sh
bun dev
```

- Pokretanje izoliranog pregleda pojedine komponente (podržava HMR i toplu ažuraciju stavki):

```sh
bun dev Copy
```

- Preglednik uniformno pristupa `http://127.0.0.1:3000` (koristi se `127.0.0.1` umjesto `localhost`).
- Nakon dodavanja ili uklanjanja direktorija s komponentama u `ui/`, potrebno je ponovno pokrenuti `bun dev` kako bi keš indeksa direktorija ponovno skenirao sve komponente.

## 3. Popis provjera u pregledniku

- Provjerite da konzola i mrežni zahtjevi nemaju greške 4xx/5xx niti iznimke u skriptama.
- Nema prelijevanja vodoravne trake za pomicanje ni na desktopnoj (`1280x800`) ni na mobilnoj (`390x844`) verziji.
- Kartice, padajući izbornici, otvaranje i zatvaranje dijaloškog prozora (Esc/prekrivka), povratna informacija o kopiranju, filtriranje pretragom i navigacija tipkovnicom mogu se ispravno aktivirati.
- Rubovi liste kartica, polja za unos, bloka koda i gumba s ikonama su poravnani; nema pomicanja niti prelijevanja teksta.
