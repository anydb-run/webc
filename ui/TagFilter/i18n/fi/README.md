# Tunnisteiden mukaan kortteja suodattava alasvetovalikko

Hydratoidaan palvelimelta suoraan toimitettu `.TagFilter`-alasvetovalikko (`ui/Select`-komponentin DOM-rakenne) interaktiiviseksi `Select`-komponentiksi. Kun tunniste valitaan, piilotetaan scope-alueen ne `.TlCard`-kortit, jotka eivät vastaa valittua tunnisteeta, sekä ne `.TlYear`-elementit, joissa ei ole näkyviä kortteja.

## Liittämisen avainkohdat

Välitä `tagFilter(scope)`-funktiolle juurisolmu, joka sisältää sekä suodatinpalkin että aikajanaluukun. Suodatus vaikuttaa vain tähän kontteeriin. Pääpalkki ja vetolaatikko sitoutetaan kerran kummallekin; tuhoutumisen yhteydessä kutsutaan kummankin siivousfunktio erikseen. Valinnaisella toisella parametrilla voidaan määrittää aluksi valittu tunniste; jos se jätetään pois, kaikki tunnisteet ovat valittuna.

## Käyttöesimerkki

```js
// Sivulta suoraan toimitettu tai kloonattu scope-alue sisältää .TagFilter- ja .TlCard[data-tag]-elementtejä
const un = tagFilter(scope)
```

## Sovellusohjeet

- Valintakohteen solmu on `.Opt[data-val]`; tyhjä `data-val` tarkoittaa kaikkia; `.OptTxt` sisältää tunnistenimen ja valinnainen `.OptMeta` artikkelien lukumäärän.
- Kortin `.TlCard[data-tag]` tunnisteet ovat välilyönnein erotellut tunniste-slugit.
- Palautetaan purkufunktio; kloonattuun vetolaatikon sisältöön voidaan soveltaa suodatus uudelleen, ja kukin toimii itsenäisesti.
