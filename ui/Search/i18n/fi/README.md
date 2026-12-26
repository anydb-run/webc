# Globaali komentovalikon hakuosio

Pyöreä summa lasin hakupainike yhdessä ponnahduvalla suodatuspaneelilla, tukee `/`- ja `Cmd+K`-pikanäppäimiä, päivittää hakulähteen automaattisesti ilman sivun uudelleenlatausta kieltä vaihdettaessa, ylös- ja alas-valintaa näppäimistöllä sekä mobiilinäppäimistön mukautuvaa asettelua.

## Liittämisen avainkohdat

Paneelin avaaminen riittää syöttämiseen. Komponentti lataa samanaikaisesti hakulistamoduulin ja tiedot, ja latauksen aikana näytetään `Load`. Epäonnistumisen jälkeen voidaan yrittää uudelleen. Tuloksen valitsemisessa `onPick(item)` saa täydellisen kohteen, ja sovellus päättää, miten navigoidaan. Jos paneeli halutaan avata vain kerran, kutsu `searchOpen`-funktiota ja tallenna sen palauttama sulkimisfunktio.

## Käyttöesimerkki

```js
const [init, unmount] = Search(
  nav_right,
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)
init(fetchCatalog)
```

Jos tiedot tulevat komponentin sanastosta, ne voidaan alustaa suoraan sanaston takaisinkutsussa. Kun kieli muuttuu, kutsu `init` uudestaan, ja jo avattu paneeli päivittää tulokset uudella luettelolla säilyttäen hakusanan.

```js
const un_i18n = $i18n((copy_title, copy_brief) => {
  init(() => [[copy_title, copy_brief, '/Copy']])
})
```

Sivun sulkemisen yhteydessä kutsu ensin `un_i18n()`-funktiota ulkoisen tilauksen purkamiseksi ja sen jälkeen `unmount()`-funktiota paneelin sulkemiseksi sekä pikanäppäinten vapauttamiseksi.

## Parametrit ja vienti

- Kutsu `Search(dom, pop_dom, onPick?)` -funktiota haku-painikkeen ja pikanäppäinten liittämiseen. Se palauttaa `[init, unmount]`. Käytä `init(sourceGet)` -funktiota latausfunktion asettamiseen tai vaihtamiseen.
- Nimetty vienti `searchOpen(pop_dom, sourceGet, onPick, onClose, onPushSub)`: avaa haku-paneelin välittömästi ja palauttaa sulkemistoiminnon
- `sourceGet(lang, signal)` vastaanottaa kielikoodin ja valinnaisen peruutussignaalin. Palauttaa tietueiden taulukon tai Promise-objektin, joka resolvoituu kyseiseksi taulukoksi. Jokainen tietue on muotoa `[name, brief, href?]`, eli nimi, lyhyt esittely ja valinnainen linkki. Jos tuloksia ei ole, palautetaan `[]`. Kielen vaihtamisessa, tietolähteen vaihtamisessa tai paneelin sulkemisen yhteydessä vanhat signaalit keskeytetään, joten viivästyneet tulokset eivät korvaa uutta luetteloa.
- `onPick(item)` vastaanottaa valitun koko tieduen. Palautusarvo ei ole tarpeen. Komponentti sulkee paneelin välittömästi kutsun jälkeen.
