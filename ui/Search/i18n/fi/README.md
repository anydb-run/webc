# Globaali komentovalikon hakuosio

Pyöreä sumeapintainen hakupainike yhdessä ponnahdussuodatuspaneelin kanssa. Tukee pikanäppäimiä `/` ja `Cmd+K`, näppäimistön ylös- ja alaspäin-valintaa sekä mobiililaiteiden pehmeän näppäimistön mukautuvaa asetelmaa.

## Käyttöesimerkki

```js
const unmount = Search(
  nav_right,
  () => [['Copy', 'Kopioi komponentti yhdellä napsautuksella', '/Copy']],
  modal_host,
  ([name, , href]) => console.log(name, href)
)
```

## Parametrit ja vienti

- Oletusvientinä on `Search(dom, listGet, pop_dom, onPick)`: liittää hakupainikkeen ja globaalin pikanäppaimen sekä palauttaa funktion `unmount()`.
- Nimetty vienti `searchOpen(pop_dom, listGet, onPick, onClose)`: näyttää suodatuspaneelin suoraan ja palauttaa sulkemistoiminnon.
- `listGet`: tukee taulukkoa tai synkronista/epäsynkronista funktiota, joka palauttaa luettelon muodossa `[name, brief, href?]`.
