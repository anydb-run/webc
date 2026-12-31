# Muokkaa yksittäistä tekstiriviä paikan päällä

Soveltuu lyhyille teksteille, kuten käyttäjänimille ja nimimerkeille. Napsauta kynäkuvaketta tai kaksoisnapsauta nykyistä arvoa, jolloin syöttökenttä korvaa näytettävän rivin ja valitsee alkuperäisen tekstin. Tallenna Enterillä tai valintamerkillä, peruuta Esc:llä tai ristikuvakkeella. Kun fokus siirtyy pois, luonnos säilytetään.

```js
const [init, start, unmount] = InlineEdit(dom, 'Mira', rename, onSaved, 'nickname')
init('käyttäjänimi', 'Tämä käyttäjänimi on jo käytössä')
```

- `rename(value)` vastaanottaa tekstin, josta on poistettu alku- ja lopputilan välilyönnit. Onnistuneesta tallennuksesta palautetaan `1`, hylkäyksestä `0`, ja verkkovirheen sattuessa virhe heitetään suoraan. Asynkroninen palautus on tuettu.
- Tyhjää sisältöä ei voi lähettää. Jos sisältö ei muutu, toiminto sulkeutuu välittömästi. Epäonnistuneen tallennuksen jälkeen syöttö säilytetään ja sitä voidaan yrittää uudelleen muokkauksen jälkeen. Valinnainen `onSaved(value)` kutsutaan vasta, kun todellinen muutos onnistuu.
- Viimeinen parametri määrittää alkuperäisen syöttökentän `autocomplete`-asetuksen; oletusarvo on `off`.
- `init(title, invalid?)` päivittää otsikon ja hylkäysilmoituksen. Sen voi kutsua uudelleen kieltä vaihdettaessa, jolloin nykyinen syöttö säilytetään ennallaan.
- Ulkoisella painikkeella voidaan kutsua `start()`-metodia muokkaamisen aloittamiseksi. Sivulta poistuttaessa kutsutaan `unmount()`-metodia.

Kun useita syöttökenttiä lähetetään yhdessä, [EditRow](https://webc.site/zh/ui/EditRow) -komponentin `editForm`-ominaisuutta voidaan käyttää lomakkeen määrittämiseen omalle sivulleen.
