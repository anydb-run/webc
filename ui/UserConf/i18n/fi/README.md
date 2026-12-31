# Yhdistä tiliasetukset tarpeen mukaan

Luo asetussivu komennolla `init(load)` ja lisää kentät `push`-komennolla näytön mukaisessa järjestyksessä. Jokainen instanssi määritetään erikseen, eikä lisäämättä jääneitä kenttiä näytetä. Vähimmäisasetuksissa riittää yksi kenttä.

```js
const settings = init(load).push(nameField(rename))
```

Kun asetussivu avataan, näytetään ensin `Load`. Kun tiedot ovat valmiit, näytetään yleiskatsaus. Valikko ja poistovarmistusruutu ladataan vasta yhteystietoluettelon avautuessa, ja latauksen aikana näytetään `Load`. Vasta muokkaussivulle siirryttäessä ladataan kyseiseen kohtaan tarkoitettu puhelinnumeron syöttökenttä, vahvistuskoodi, salasana tai kuvan rajauskomponentti. Odottamisen aikana voi palata takaisin, eikä myöhässä saapuneet tulokset ylikirjoita nykyistä sivua.

Demossa oleva "Olemassa oleva profiilikuva"-kytkinellä voi verrata lataus- ja leikkausvalintapisteitä. Kun se sammutetaan ja sen jälkeen kytketään uudelleen päälle, aiemmin tallennettu profiilikuva palautuu. Kytkin vaikuttaa vain demo-tilaan. Integraatiossa profiilin avatarin osoite määrää näyttötilan.

## Yhdistelmäkenttä

`push(...field_li)` palauttaa saman asennustoiminnon ja tukee ketjutettuja kutsuja. Kun sivu on auki ja kenttiä lisätään, olemassa olevat syötteet ja varmistuskoodin odotusjaksot säilyvät.

```js
const settings = init(load)
  .push(avatarField(upload), nameField(rename))
  .push(emailField(sendEmail, saveEmail, primaryEmail, removeEmail))
  .push(phoneField(sendPhone, savePhone, primaryPhone, removePhone))
  .push(passwordField(changePassword))

const off = initAuth(accountLi, switchAccount, signout, signoutAll, forget, settings)
```

`initAuth` on [Auth](https://webc.site/zh/ui/Auth):n `init`. Voidaan myös kutsua suoraan: `const unmount = settings(dom, uid, onSaved, onBack)`. Kun `onBack` välitetään, etusivulla näkyy takaisin-painike. Kun tallennus onnistuu, valinnainen `onSaved` kutsutaan, jotta ulkoinen osuus voi päivittää tililistan. Kun poistutaan sivulta, kutsutaan `unmount()`.

## Muokkaustavat

- Kun profiilikuvaa ei ole, näytetään teksti "Profiilikuva". Klikkaamalla tekstiä tai lyijykynää voi suoraan valita kuvan. Kun profiilikuvaa on jo, klikkaamalla kuvaa tai lyijykynää siirrytään [ImgCrop](https://webc.site/zh/ui/ImgCrop)-rajaukseen, jossa kuvaa voi rajata uudelleen tai vaihtaa. Profiilikuva päivitetään vasta tallentamisen jälkeen.
- Käyttäjanimeä muokataan paikan päällä [InlineEdit](https://webc.site/zh/ui/InlineEdit)-elementillä. Enter tallentaa, Esc peruuttaa.
- Salasanaa ja yhteystietoja muokataan omilla sivuillaan. Palattaessa alleittamatta jääneet muutokset hylätään. Asetusten etusivulla näytetään vain pääsähköpostiosoite ja pääpuhelinnumero.

## Tietojen luku

`load(uid, signal)` palauttaa `[käyttäjänimi, sähköpostiosoitteet, puhelinnumerot, profiilikuvan osoite, onko salasana asetettu]`. Jokainen yhteystieto on muodossa `[arvo, onko pää]`. Jokaisella yhteystietotyypillä on yksi pääyhteys; tyhjät listat on `[]`, ja jos profiilikuvaa ei ole, käytetään tyhjää merkkijonoa. Älä palauta salasanaa.

```js
const profile = [
  'Mira',
  [['mira@example.com', true], ['work@example.com', false]],
  [['+8613900000000', true]],
  '/avatar/mira.webp',
  true
]
```

`uid` on sen käyttäjän ID, jonka asetusrivin on avattu, ja se voi poiketa nykyisen tunnuksen ID:stä. Palvelin on tarkistettava kirjaustila ja käyttöoikeudet kyseisen ID:n perusteella. Latausvirheen voi yrittää uudelleen, ja asetusnäkymästä poistuminen peruuttaa latauksen sekä ohittaa myöhässä saavuneen vastauksen.

## Tietojen tallentaminen

Palvelu voi palauttaa tuloksen suoraan tai palauttaa Promise-olion. Pois lukien latauksen ja vahvistuskoodin lähdyksen onnistunut tallennus palauttaa `1`, hylkäys palauttaa `0` ja pyynnön poikkeus heitetään suoraan. Virhettäessä syöte säilytetään. Tallentamisen aikana toistuvien lähetysten tekeminen ei ole sallittua. Palautuksen tai ikkunan sulkemisen jälkeen jo lähetetyt toiminnot jatkuvat, ja onnistuessa ulkoista päivittämistä ilmoitetaan silti.

- `rename(uid, name)` tallentaa käyttäjätunnuksen alku- ja loppuvaltileet poistettuina, mikä vastaa tilin listauksessa näkyvää nimeä.
- `upload(uid, file)` vastaanottaa rajatun 512 × 512 PNG-tiedoston. Onnistuessa palautetaan näyttöön soveltuva profiilikuva-osoite, virhettäessä tyhjä merkkijono. Profiilikuvan näyttämistä voidaan räätälöidä `avatarField(upload, renderAvatar)`-avustimella, jossa `renderAvatar(dom, url)` palauttaa purkufunktion. Profiilikuva-osoitteen on oltava kankaan luettavissa. Jos esitettävä arvo on resurvin tunniste, voidaan lisätä kolmas parametri `source(value, container)`, joka palauttaa luettavan kuvan osoitteen.
- `avatarField(upload, renderAvatar, source, min_size)`-avustimen neljäs parametri määrittää alkuperäisessä kuvassa käytettävän pienimmän rajausreunan. Oletuksena säilytetään 256 pikseliä kaksinkertaisella näytöskaalauksella. Oletusraynaudusta käytettäessä voidaan kirjoittaa `avatarField(upload, undefined, undefined, 320)`. Tallentaminen ei ole mahdollista, jos kuvien koodinpurku epäonnistuu tai koko on riittämätön.
- `changePassword(uid, current, next)` muuttaa salasanan. Ensimmäisen kerran salasanaa asetettaessa `current` on tyhjä merkkijono. Käyttöliittymä tarkistaa uuden salasanan kahdesti, ja palvelin validaatiota nykyisen ja uuden salasanan.

## Useita sähköposteja ja puhelinnumeroita

Molempien tyyppejien yhteystavat käyttävät samoja toimintoja. Ensimmäisellä kynän painalluksella lisätään suoraan. Jos tallennetta on jo, kynän painallus vie hallintalistalle, ja listan alareunan plus-painikkeella voidaan lisätä lisää merkintöjä. Jokainen merkintä on muokattavissa. Muiden kohteiden valikosta voidaan asettaa tärkeimmäksi tai vahvistaa poisto. Pääaseman poistamiseksi aseta ensin toinen merkintä pääasemaksi.

- `send(uid, value, signal)` lähettää vahvistuskoodin uuteen sähköpostiosoitteeseen tai puhelinnumeroon ja palauttaa uudelleenlähdyksen odotusaikasekunnit. Lähdyksen epäonnistuessa poikkeus heitetään. Muokkauksen perumisen yhteydessä lähetys keskeytetään. Puhelinnumero sisältää kansainvälisen etunumeron, esimerkiksi `+8613900000000`.
- `save(uid, previous, value, code)` validaatioi ja lisää tai korvaa yhteystavan. Lisäyksen yhteydessä `previous` on tyhjä merkkijono, ja ensimmäinen merkintä tulee automaattisesti päämerkinnäksi. Korvauksessa alkuperäinen pääasema säilyy.
- `primary(uid, value)` asettaa määritetyn arvon kyseisen tyypin ainoaksi päämerkinnäksi. Alkuperäinen päämerkintä säilyy tavallisena merkintänä.
- `remove(uid, value)` poistaa ei-päämerkinnän.

## Laajennukset

`settings.push(customField)` lisää mukautettua komponenttia. `customField(dom, uid, profile, onSaved, open)` vastaanottaa kiinnityspisteen, käyttäjätunnisteen, nykyisen profiilin, päivityspalvelun ja sivun avaamisfunktio. Komponentti voi käyttää [EditRow](https://webc.site/zh/ui/EditRow):ta, tallentamisen onnistuessa kutsua `onSaved?.()` ja palauttaa purkufunktion omien kuuntelijoiden ja resurssien vaputtamiseksi.

`open(view)`-kutsu siirtää alisivulle. `view(body, setTitle, back)` kiinnittää sisällön `body`-solmuun, `setTitle(text)` päivittää otsikon, ja funktio palauttaa purkufunktion. Tallentamisen onnistuessa tai peruutuksessa kutsutaan `back()`. Monitasoisilla sivuilla `open(view, previous)`-avustimella voidaan määrittää, miten edellinen sivu rakennetaan uudelleen; jättämättä se palauttaa asetuksen etusivulle.
