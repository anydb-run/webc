# Sujuvad mattklaasist kaardid ja loendid

Pool-läbipaistva klaasiefektiga lingi- ja toimingukaardid ning adaptiivne ruudustikuloend; hiirega üle sõites ilmub paremal õhuke nool ja toetakse aktiivse oleku esiletõstmist.

## Ühenduse võtmepunktid

Kinnitage komponent, kutsudes välja `Card(dom)`, ja kuvage tavapärased lingid `init(item_li, index?)` abil — brauser vastutab ümbersuunamise eest. Kui edastate `onPick(item, index)`, lülitab klõps esmalt valitud elemendi, seejärel annab algse kirje ja indeksi tagasisidele, et rakendus navigeerimist käsitleks. Eemaldage esiletõstmine `setActive(-1)` abil ja kutsuge lehel lahkudes välja `unmount()`.

## Kasutusnäide

```js
const [init, setActive, unmount] = Card(host, openCard)
init([['Copy', 'Üheklõpsuga kopeerimise komponent', '/Copy']], 0)
```

## Parameetrid ja eksport

- `Card(dom, onPick?)` tagastab `[init, setActive, unmount]`. Iga element on vormis `[name, brief, href?]`. Kui `init`-i indeksit ei esitata, säilitatakse kehtiv valitud positsioon.
- Nimetatud eksport `cardOne(dom, name, brief, href, onTap)`: kinnitab ühe kaardi ja tagastab `unmount()`
- `.Card > .Name` kasutab horitaalset painduvat paigutust ning lubab ümberminekut, et võimaldada staatussiltide kõrvuti kuvamist pealkirja kõrval
- `.Card.Draft`：mustandiseisundi variant, kasutab katkist ambervärvi õhukest äärjoont ja heleda soojatoonilise klaasilise taustatooni, et arendusrežiimis eristada avaldamata kirjeid
