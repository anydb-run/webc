# Demonstracijų rašymo ir derinimo vadovas

Kiekvienas komponentas `ui/<Comp>/demo/` kataloge turi savarankišką peržiūrą, nereikalaujančią galinio serverio ar papildomos konfigūracijos, pritaikytą kelioms kalboms, todėl jį patogu derinti atskirai ir tikrinti naršyklėje automatiškai.

## 1. Demonstracijų rašymo taisyklės (`ui/<Comp>/demo/`)

- Įėjimo faile `demo/_.js` eksportuojama grynoji funkcija `(dom) => unmount`. Atliekant išmontavimą komponentą, `i18n` prenumeratas ir DOM mazgus reikia išvalyti naudojant `$un([...], () => $rm(dom, wrap))`.
- Demonstracijos tekstas rašomas faile `demo/i18n/zh/_.nt` ir vietoje atnaujinamas per `$i18n` (draudžiama tiesiogiai užrašyti natūraliosios kalbos eilutes, taip pat negalima, kai nėra `demo/i18n/`, perimti komponento pagrindiniame `_.nt` faile esančių tekstų).
- Bendro pobūdžio konteinerių išdėstymui pirmiausia naudokite [ui/_demo](../../ui/_demo/_.js) komponentus (pvz., `DemoRow`, `DemoCol`, `DemoMsg`). Tik komponento demonstracijai skirtas stilius rašomas `demo/_.styl` faile; demonstracinio pobūdžio tarpus, foną ar apvadas draudžiama atgaliai įtraukti į paties komponento `_.styl` failą.
- Draudžiama `demo/_.styl` faile naudoti `@import '../_.styl'` ar importuoti stilius iš kitų komponentų. Demonstruojamas komponentas ir jo priklausomybės turi būti importuojamos naudojant JS `import`.
- Pagrindinei būsenai ir tipiniams sąveikos scenarijams parodyti naudokite imituojamus duomenis ir venkite pasikartojančių bei nereikalingų elementų:
  - Demonstracijoje komponento pavadinimo, ilgo aprašymo ar „kinų / anglų" kalbų perjungimo mygtuko nekartokite.
  - Viršutinėje svetainės juostoje jau integruota [I18n](../../ui/I18n/); derinant atskirą komponentą komanda `bun dev <Comp>`, [dev.js](../../pkg/cli/src/cmd/dev.js) automatiškai viršutiniame dešiniajame kampe prijungs pasaulinį kalbų perjungiklį.
  - Modifinius dialogo langus primenančius komponentus (pvz., [Box](../../ui/Box/)) turi atidaryti mygtuko paspaudimas; jų negalima automatiškai rodyti prisijungus, nes jie užgoštų visą puslapį.

## 2. Vietinio derinimo komandos

- Paleiskite visos bibliotekos demonstracinės svetainės peržiūrą (pridėjus arba pakeitus `ui/` komponentus ar vertes indeksas automatiškai atnaujinamas, o pakeitimai įkeliami be atnaujinimo):

```sh
bun dev
```

- Paleiskite atskiro komponento izoliuotą peržiūrą (palaikoma HMR ir vertių atnaujinimas be atnaujinimo):

```sh
bun dev Copy
```

- Naršyklėje visada naudokite `http://127.0.0.1:3000` (naudokite `127.0.0.1`, o

## 3. Naršyklės priėmimo patikros sąrašas

- Patikrinkite, ar konsolėje ir tinklo užklausose nėra 4xx/5xx klaidų ar skriptų išimčių.
- Tiek darbalaukio (`1280x800`), tiek mobiliojo (`390x844`) versijose neturėtų būti horizontaliosios slinkimo juostos ar turinio išsiliejimo.
- Keičiant kalbą (pvz., kinų / anglų / japonų / arabų RTL), demonstracijos pavadinimas, mygtukai ir būsenos tekstas turi vietoje sinchroniškai atsinaujinti.
- Skirtukai, išskleidžiamieji pasirinkimai, dialogo langų atidarymas ir uždarymas paspaudus Esc arba per dangtelį, kopijavimo atsiliepimas, paieškos filtras bei klaviatūros navigacija turi veikti kaip numatyta.
- Kortelių sąrašo, įvesties laukų, kodų blokų ir piktogramų mygtukų kraštų linijos turi būti sulygiuotos, o tekstas neturi būti suspaustas ar perskirtas į kitą eilutę.
