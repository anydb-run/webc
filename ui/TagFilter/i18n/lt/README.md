# Kortelių filtravimo pagal žymes išskleidžiamasis sąrašas

Serverio tiesiogiai sugeneruotą `.TagFilter` išskleidžiamąjį sąrašą (`ui/Select` DOM struktūrą) hidruokite į interaktyvų `Select`. Pasirinkus žymę, slėpkite scope'e neatitinkančias `.TlCard` bei `.TlYear`, kuriuose nėra matomų kortelių.

## Integravimo pagrindiniai punktai

Į `tagFilter(scope)` perduokite šakninį mazgą, kuriame kartu yra ir filtravimo juosta, ir laiko juostos kortelės. Filtravimas veikia tik šį konteinerį. Pagrindinę juostą ir stalčių prisijunkite po vieną kartą, o naikinant atskirai iškvieskite kiekvieno jų valymo funkciją. Antruoju parametru galima nurodyti iš pradžių pasirinktą žymos vertę; jei jis praleidžiamas, pasirenkamos visos.

## Naudojimo pavyzdys

```js
// Puslapyje tiesiogiai sugeneruotame arba nukopijuotame scope'e yra .TagFilter ir .TlCard[data-tag]
const un = tagFilter(scope)
```

## Sutartys

- Parinkčių mazgai – `.Opt[data-val]`; tuščias `data-val` reiškia „visos"; `.OptTxt` – žymės pavadinimas, pasirinktinis `.OptMeta` – įrašų skaičius
- Kortelių `.TlCard[data-tag]` žymių slug atskiriami tarpais
- Grąžina atjungimo funkciją; nukopijuoto slenkstinio skydelio turiniui funkciją galima iškvieti dar kartą – kiekvienas filtravimas veikia nepriklausomai
