# Okvir za responsivnu dokumentaciju i poravnanje rasporeda stranice

Čisto stilizirani responsivni sustav mreže koji ponovno koristi postavke rasporeda `Lg` kako bi pružio okvir za poravnanje maksimalne širine `.PageW`, trokolonski raspored dokumentacije (`.DocGrid`) i dvokolonski prikaz (`.Col2`).

## Ključne točke integracije

Na ulazu u stranicu uvezite stilove, a zatim po redoslijedu – lijeva bočna traka, glavni sadržaj i sadržajnik – umetnite postojeće čvorove. Ako nema sadržajnika, kontejneru dodajte `NoToc`, a ako nema bočne trake, dodajte `NoSide`. Prebacivanje između breakpointova upravlja CSS, pa stranica ne mora registrirati slušatelj promjena veličine prozora.

## Primjeri uporabe

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Objašnjenje stilskih klasa

- `.PageW`：ponovno koristi `--w-max` (zadano `1360px`) i `--pad-x`, te ostaje piksel-piksel poravnata s `.Nav` lijevo i desno (bočna traka i drugi sadržaj više ne zahtijevaju kompenzaciju negativnim marginama)
- `.DocGrid` omogućuje glavnom sadržaju da zauzme preostalu širinu između bočnih traka. Maksimalna širina bočne trake iznosi `236px`, a sadržajnika `216px`, pri čemu su ograničene na `34%`, odnosno `24%` širine kontejnera. Ako širina vidika ne prelazi `1100px`, desna `.Toc` se skriva, a ako ne prelazi `760px`, prikaz se svodi na jednu stupicu.
- `.DocGrid.NoSide`: dvostupčani raspored bez lijeve navigacije
- `.DocGrid.NoToc`: kada desni sadržaj nije prisutan, oslobađa desni stupac i omogućuje glavnom području teksta da iskoristi preostalu širinu (podržano u kombinaciji s `.WideSide` i `.NoSide`)
- `.DocGrid.WideSide` povećava maksimalnu širinu bočne trake na `252px`, što je prikladno za kartice vremenske linije. Ako širina vidika ne prelazi `1180px`, sadržajnik se skriva, a ako ne prelazi `860px`, prikaz se svodi na jednu stupicu.
- `.Col2` pomoću Flexa postavlja dvije podstupce `.Col` na jednaku širinu. Ako širina vidika ne prelazi `900px`, obje stupce poredaju se jedna ispod druge.
