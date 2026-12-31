# Demonstracijų rašymo ir derinimo vadovas

Kiekvienas komponentas kataloge `ui/<Comp>/demo/` turi savarankišką peržiūrą, be jokio backendo ar pradinio ryšio kelių, pritaikytą kelioms kalboms, palankią atskiram derinimui ir automatizuotam priėmimui naršyklėje.

## 1. Demonstracijų rašymo taisyklės (`ui/<Comp>/demo/`)

- Įėjimo faile `demo/_.js` eksportuojama grynoji funkcija `(dom) => unmount`; išmontavimo metu komponentą, `i18n` prenumeratas ir DOM mazgus išvalyti naudojant `$unRoot(wrap, [...])`.
- Demonstracijos tekstai rašomi faile `demo/i18n/zh/_.nt` ir vietoje atnaujinami per `$i18n` (draudžiama tiesiogiai koduoti natūralios kalbos eilutes, o esant katalogo `demo/i18n/` nebuvimui – perimti komponento pagrindiniame `_.nt` tekstus).
- Bendrojo konteinerio išdėstymui pirmiausia naudoti [ui/_demo](../../../ui/_demo/_.js) komponentus (pvz., `DemoRow`, `DemoCol`, `DemoMsg`); tik komponento demonstracijai skirti stiliai rašomi faile `demo/_.styl`. Demonstracinio pobūdžio tarpų, fono ar apvado atgaliai įtraukti į paties komponento `_.styl` draudžiama.
- Faile `demo/_.styl` naudoti `@import '../_.styl'` ar kitų komponentų `@import` draudžiama; demonstruojamas komponentas ir jo priklausomybės įtraukiami per JS `import`.
- Pagrindinei būsenai ir tipiniams sąveikos scenarijams parodyti naudoti imituotus duomenis, vengti pasikartojančių ar perteklinių elementų:
  - Demonstracijoje nekartoti komponento pavadinimo, ilgos aprašymo pastraipos ar „kinų / anglų" kalbų perjungimo mygtuko
  - Viršutinėje demonstracinės svetainės juostoje jau integruota [I18n](../../../ui/I18n/); derinant atskirą komponentą komanda `bun dev <Comp>`, [dev.js](../../../pkg/cli/src/cmd/dev.js) automatiškai viršutiniame dešiniajame kampe prijungs pasaulinį kalbų perjungiklį
  - Modifinio lango tipo komponentai (pvz., [Box](../../../ui/Box/)) paleidžiami paspaudus mygtuką; išmontavimo metu jų automatiškai neatidaryti taip, kad uždengtų visą puslapį

## 2. Vietinio derinimo komandos

- Paleisti visos bibliotekos demonstracinės svetainės peržiūrą (pridėjus ar pakeitus `ui/` komponentus ar įrašus indeksas automatiškai atnaujinamas, o pakeitimai įkeliami be puslapio atnaujinimo):

```sh
bun dev
```

- Paleisti atskiro komponento izoliuotą peržiūrą (palaikomas HMR ir įrašų atnaujinimas be puslapio atnaujinimo):

```sh
bun dev Copy
```

- Naršyklėje vieningai naudoti adresą `http://127.0.0.1:3000` (naudoti `127.0.0.1`, o ne `localhost`).

## 3. Priėmimo naršyklėje sąrašas

- Patikrinti, kad konsolėje ir tinklo užklausose nebūtų 4xx/5xx klaidų ar skriptų išimčių.
- Darbalaukio (`1280x800`) ir mobiliojo (`390x844`) ekrane horizontalios slinkimo juostos ar turinio išklotų nebuvo.
- Keičiant kalbą (pvz., kinų / anglų / japonų / arabišką RTL), demonstracijos pavadinimas, mygtukai ir būsenos tekstai vietoje sinchroniškai atnaujinti.
- Skirtukai, išskleidžiamieji pasirinkimai, lango atidarymas ir uždarymas paspaudus Esc arba per dangtelį, kopijavimo atsiliepimas, paieškos filtras bei klaviatūros navigacija veikia kaip numatyta.
- Kortelių sąrašų, įvesties laukų, kodų blokų ir piktogramų mygtukų kraštai sulygiuoti, tekstas neglaudžiamas ir neperkeliamas į naują eilutę.
