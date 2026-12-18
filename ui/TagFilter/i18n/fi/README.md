# Tunnisteiden mukaan kortteja suodattava alasvetovalikko

Hydratoidaan palvelimelta suoraan toimitettu `.TagFilter`-alasvetovalikko (`ui/Select`-komponentin DOM-rakenne) interaktiiviseksi `Select`-komponentiksi. Kun tunniste valitaan, piilotetaan scope-alueen ne `.TlCard`-kortit, jotka eivät vastaa valittua tunnisteeta, sekä ne `.TlYear`-elementit, joissa ei ole näkyviä kortteja.

## Käyttöesimerkki

```js
// Sivulta suoraan toimitettu tai kloonattu scope-alue sisältää .TagFilter- ja .TlCard[data-tag]-elementtejä
const un = tagFilter(scope)
```

## Sovellusohjeet

- Valintakohteen solmu on `.Opt[data-val]`; tyhjä `data-val` tarkoittaa kaikkia; `.OptTxt` sisältää tunnistenimen ja valinnainen `.OptMeta` artikkelien lukumäärän.
- Kortin `.TlCard[data-tag]` tunnisteet ovat välilyönnein erotellut tunniste-slugit.
- Palautetaan purkufunktio; kloonattuun vetolaatikon sisältöön voidaan soveltaa suodatus uudelleen, ja kukin toimii itsenäisesti.
