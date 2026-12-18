# Atsakingo dokumento ir puslapio išlyginimo maketo pagrindas

Grynojo stiliaus atsakinga tinklelio sistema, pernaudojanti `Lg` išdėstymo žetonus ir teikianti `.PageW` maksimalaus pločio išlyginimo rėmą, trijų skilties dokumento (`.DocGrid`) bei dviejų skilties demonstracijos (`.Col2`) išdėstymo standartus.

## Naudojimo pavyzdžiai

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Stiliaus klasių aprašymas

- `.PageW`：naudojamas `--w-max` (numatytoji vertė – `1360px`) ir `--pad-x`, o `.Nav` išlaikomas lygiavimas pagal pikselius kairėje ir dešinėje (šoninės juostos bei kitam turiniui nebereikia kompensacinio neigiamo išstūmos dydžio)
- `.DocGrid`: trys skiltys užima visą `.PageW` plotį (`--w-side` + `minmax(0, 1fr)` + `--w-toc`), o siaurame ekrane dešinėje esanti `.Toc` automatiškai suskleidžiama ir paverčiama viena skiltimi
- `.DocGrid.NoSide`: dviejų stulpelių maketas, kai nėra kairiosios navigacijos
- `.DocGrid.NoToc`: kai dešinėje nėra turinio sąrašo, atleidžiama dešinioji skiltis, todėl pagrindinis turinys gali užimti likusį plotį (galima derinti su `.WideSide` ir `.NoSide`)
- `.DocGrid.WideSide`: praplečia kairiąją skiltį (`--w-side-wide`, tinka laiko juostos kortelių turinio sąrašui), o esant mažesniam nei `860px` ekranui suskleidžiama į vieną skiltį
- `.Col2`: dviejų lygiavertių stulpelių konteineris (naudojamas kartu su `.Col` substulpeliais), mažesniems nei `900px` ekranams sutampomas į vieną stulpelį
