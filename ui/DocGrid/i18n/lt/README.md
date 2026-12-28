# Atsakingo dokumento ir puslapio išlyginimo maketo pagrindas

Grynojo stiliaus atsakinga tinklelio sistema, pernaudojanti `Lg` išdėstymo žetonus ir teikianti `.PageW` maksimalaus pločio išlyginimo rėmą, trijų skilties dokumento (`.DocGrid`) bei dviejų skilties demonstracijos (`.Col2`) išdėstymo standartus.

## Prieigos pagrindai

Puslapio įėjimo vietoje importuokite stilius ir esamus mazgus išdėstykite kairės šoninės juostos, pagrindinio turinio bei turinio sąrašo tvarka. Neturint turinio sąrašo, konteineriui priskirkite `NoToc`, neturint šoninės juostos – `NoSide`. Pertraukos taškų perjungimą atlieka CSS, todėl puslapiui nereikia registruoti lango dydžio stebėtojo.

## Naudojimo pavyzdžiai

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Stiliaus klasių aprašymas

- `.PageW`：naudojamas `--w-max` (numatytoji vertė – `1360px`) ir `--pad-x`, o `.Nav` išlaikomas lygiavimas pagal pikselius kairėje ir dešinėje (šoninės juostos bei kitam turiniui nebereikia kompensacinio neigiamo išstūmos dydžio)
- `.DocGrid` leidžia pagrindiniam turiniui užimti likusį plotį tarp abiejų šoninių juostų. Šoninės juostos didžiausias plotis – `236px`, turinio sąrašo – `216px`; jie atitinkamai ribojami iki `34 %` ir `24 %` konteinerio pločio. Kai peržiūros langas neviršija `1100px`, dešinėje esanti `.Toc` paslepiama, o neviršijus `760px` – suspaudžiama į vieną stulpelį.
- `.DocGrid.NoSide`: dviejų stulpelių maketas, kai nėra kairiosios navigacijos
- `.DocGrid.NoToc`: kai dešinėje nėra turinio sąrašo, atleidžiama dešinioji skiltis, todėl pagrindinis turinys gali užimti likusį plotį (galima derinti su `.WideSide` ir `.NoSide`)
- `.DocGrid.WideSide` didina šoninės juostos didžiausią plotį iki `252px`, todėl tinka laiko juostos kortelėms. Kai peržiūros langas neviršija `1180px`, turinio sąrašas paslepiamas, o neviršijus `860px` – suspaudžiamas į vieną stulpelį.
- `.Col2` su Flex padaro du `.Col` postrupinius stulpelius vienodo pločio. Kai peržiūros langas neviršija `900px`, abu stulpeliai išdėstomi vienas po kitu.
