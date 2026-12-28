# Odota käyttäjän vahvistusta ennen toimenpiteen suorittamista

Soveltuu toimintoihin, kuten tokenin päivittäminen tai tietueen poisto, jotka edellyttävät toisen kerran vahvistusta. Vahvistuksen napsautus palauttaa arvon `true`, kun taas peruutus, Esc-näppäimen painallus, peitteen napsautus tai alareunan sulkemispainike palauttavat arvon `false`. Kun ponnahdusikkuna suljetaan ja aiempi kohdistus palautetaan, kutsuva osapuoli päättää, lähetetäänkö pyyntö.

```js
if (await Confirm('Päivitetäänkö token?')) await refresh()
```

## Nimeä painikkeet toimenpiteen mukaan

```js
const accepted = await Confirm(
  'Poistetaanko token?',
  'Poistamisen jälkeen tietoa ei voi palauttaa, ja siihen liittyvät sovellukset menettävät käyttöoikeutensa.',
  'Poista token',
  'Pidä'
)
if (accepted) await removeToken()
```

- `Confirm(title, detail?, accept?, cancel?)` palauttaa `Promise<boolean>`. Otsikko on pakollinen, lisätiedot näytetään oletusarvoisesti piilotettuina, ja painikkeissa näytetään oletusarvoisesti "Vahvista" ja "Peruuta".
- Kaikki teksti esitetään pelkkänä tekstinä. Avattaessa kohdistus on Peruuta-painikkeessa. Tab-näppäimellä vaihdetaan painikkeiden välillä, ja Enter- tai välilyöntinäppäimellä suoritetaan valittu toimenpide.
- Jokainen kutsuminen odottaa itsenäisesti. Päällekkäisiä avauksia käytettäessä Esc peruuttaa vain ylimmän ikkunan.

## Päivitä teksti ja sulje ennenaikaisesti

```js
const [result, init, close] = confirmOpen('Poistetaanko token?')
init('Poistetaanko token?', 'Poistamisen jälkeen tietoa ei voi palauttaa.', 'Poista', 'Pidä')
```

- Kutsu `init(title, detail?, accept?, cancel?)` sivun `$i18n`-palautuskutsussa päivittääksesi tekstin paikan päällä ja säilyttääksesi kohdistuksen. Painikkeiden oletusteksti päivittyy kielen mukaisesti.
- Kun sivu poistetaan, kutsu `close()`, mikä peruuttaa vain tämän vahvistuksen. Toistuvat kutsut eivät vaikuta toimintaan. `await result`-lauseen palautusarvo on sama kuin `await Confirm(...)`-lauseen.
- Jos mukautat [Box](https://webc.site/zh/ui/Box)-asettelua, `confirmMount(card, done)` palauttaa `[init, unmount]`. Painikkeen napsautus kutsuu `done(true)`- tai `done(false)`-funktiota, ja ulompi taso hallitsee sulkemisen ja poistamisen.
