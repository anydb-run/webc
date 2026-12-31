# preload – moduulien esilataus

`preload(loader)` palauttaa `[load, peek]`. Lataus alkaa vasta, kun `load()` kutsutaan ensimmäisen kerran, ja saman moduulin samanaikaiset kutsut käyttävät samaa Promisea. Latausvirheen jälkeen seuraava kutsu lataa moduulin uudelleen. `peek()` palauttaa synkronisesti jo ladatun moduulin ja palauttaa `undefined`, jos lataus ei ole vielä valmis.

`onIntent(button, load)` esilataa moduulin, kun osoitin siirtyy painikkeen päälle, painiketta painetaan tai näppäimistön fokus kohdistuu siihen, ja palauttaa kuuntelijan poistotoiminnon. Suositellaan esilataamaan vain moduuli, pyytämään liiketoimintadata vasta käyttäjän napsautuksen jälkeen ja näyttämään odotus- sekä uudelleenyritystilanteet `lazyView`- tai `lazyDialog`-komponentilla.

## Parametrit ja viennit

- `loadCached(loader)` palauttaa lataustoiminnon. Ensimmäinen ja rinnakkaiset kutsut jakavat saman Promise-arvon. Onnistuessa se palauttaa välittömästi välimuistissa olevan arvon, ja epäonnistuessa latausta voidaan yrittää uudelleen. Soveltuu tilanteisiin, joissa ladatut komponentit on asennettava synkronisesti.
- `loadOnce(loader)` palauttaa vain lataustoiminnon ja soveltuu painikkeisiin sekä ponnahdusikkunoihin, joissa synkronista tuloksen lukemista ei tarvita. Samanaikaiset kutsut käyttävät samaa Promisea, ja virheen jälkeen latausta voidaan yrittää uudelleen.
- `preload(loader)`: `loader()` palauttaa Promiseen tai moduulin tuonnosta saatavan odotettavan tuloksen. `load()` palauttaa jaetun lataus-Promisen; latausvirheen yhteydessä välimuisti tyhjennetään, jotta seuraava kutsu voi yrittää uudelleen, ja `peek()` palauttaa valmiin moduulin.
- `onIntent(el, load)`: kuuntelee `el`:n `pointerenter`-, `pointerdown`- ja `focus`-tapahtumia ja kutsuu `load()`-toimintoa sekä palauttaa kuuntelijan poistotoiminnon. Tapahtumia käsiteltäessä latausvirheitä sivuutetaan, mutta varsinaisessa latauksessa `load()`:ta voidaan kutsua uudelleen ja virheet voidaan käsitellä.
