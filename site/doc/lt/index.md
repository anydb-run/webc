# WebC

Minimalistiniai funkciniai žiniatinklio komponentai, kompiliacijos metu kelių kalbų palaikymas be jokių runtime sąnaudų ir statinio HTML bei dinamiškų salų svetainių variklis.

## Pagrindinis dizainas

- Jokio runtime rėmo ryšio: komponentai eksportuoja tik grynąsias funkcijas `(dom, ...args) => unmount`, kurios smulkiam grūdeliavimui skirtais `$` pirminiais vienetais tiesiogiai valdo natyviąją DOM
- Kompiliacijos metu vykdoma `$i18n` makrokomanda: kūrimo etape kelių kalbų tekstai tiesiogiai kompiliuojami į skaitmenines vietas ir pagal poreikį suskaidytas kalbos paketas su minimaliais uždarų funkcijų priedais
- Nepriklausoma nuo išorinių priklausomybių platinimo grandinė: komandos `webc dl` ir `webc pub` sukuria komponentų šaltinį, kurio nereikia diegti naudojant npm – jį galima tiesiogiai importuoti per naršyklės ESM URL arba nukopijuoti vietiniu būdu
- Statinių duomenų pirmenybė ir dinamiškos salos (SSG + Islands): pagrindinis dokumentas, navigacija, komponentų katalogas ir formulės MathML kūrimo metu iškart sugeneruojami kaip visavertis semantinis HTML, o paieška, kalbos keitimas, kodo kopijavimas ir komponentų smėlio dėžės progresyviai papildomos lengvomis salomis

> [!TIP]
> Paleidę `bun dev` terminale, galite tiesiogiai peržiūrėti šią svetainę adresu `http://127.0.0.1:3000` – palaikomas karštasis atnaujinimas failams su plėtiniais `.md`, `.pug` ir `.nt`.

## Greita pradžia

```sh
bun dev
bun site --ext .html --preview
```
