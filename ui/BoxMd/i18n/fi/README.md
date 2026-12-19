# Markdownin lukeminen ponnahdusikkunassa

Suorita `webc add BoxMd` käyttäjäehtojen, ohjeasiakirjojen ja selityssivujen näyttämiseen. Anna kutsun yhteydessä Markdown-tiedoston osoite.

```js
import BoxMd from './ui/BoxMd/_.js'

await BoxMd('/legal/$LANG/terms.md')
```

`BoxMd(url, dom?)` käyttää komponentteja [Box](https://webc.site/zh/ui/Box) ja [Md](https://webc.site/zh/ui/Md). Komponentti liitetään oletusarvoisesti sivun juurisolmuun, ja sulkeutumisen yhteydessä aiempi fokus palautetaan. `await BoxMd(url)` palauttaa arvon `false`. Ponnahdusikkunaa käytetään ainoastaan lukemiseen, eikä sen sulkeminen tallenna suostumustietoa.

- Komponentti hakee asiakirjan osoitteen `GET`-pyynnöllä, ja palvelimen onnistuessa se palauttaa Markdown-tekstin suoraan. Komponentti lukee sisällön `Response.text()`-metodilla. Verkkovirheen tai muun kuin 2xx-vastauksen yhteydessä näytetään uudelleenyrityspainike.
- Osoitteen `$LANG`-muuttuja korvataan nykyisellä kielellä, esimerkiksi `/legal/zh/terms.md`. Kun kieltä vaihdetaan ponnahdusikkunassa, sisältö ladataan uudelleen ja aiempi pyyntö keskeytyy.
- Asiakirjan ensimmäisen rivin ensimmäisen tason otsikko näytetään sisällön yläpuolella. Suhteelliset linkit ja kuvat määritetään asiakirjan hakemiston perusteella.
- Ponnahdusikkuna vie enintään 76 % näytön korkeudesta, ja sisällön vieritysalue enintään 68 %. Lyhyet asiakirjat mukautuvat sisältönsä mukaan, ja pitkiä asiakirjoja vieritetään komponentin [Scroll](https://webc.site/zh/ui/Scroll) virtuaalisen vierityspalkin avulla. Vieritys tukee vetämistä, vierityspyörää ja kosketusohjausta.
- Ponnahdusikkunan avautuessa näytetään välittömästi [Load](https://webc.site/zh/ui/Load), samalla kun asiakirja haetaan ja renderöinti- sekä vierityskomponentit ladataan tarvittaessa. Latausvirheen yhteydessä toiminto voidaan yrittää uudelleen. `Esc`-näppäin sulkee ainoastaan ylimmän ponnahdusikkunan. Kun ponnahdusikkuna on suljettava manuaalisesti, käytä nimettyä vientiä `mdDialog(url, dom?)`, joka palauttaa `[result, close]`. Sulje ponnahdusikkuna kutsumalla `close()` ja odota sen päättymistä `await result`-lauseella.
