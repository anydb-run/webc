# Pelkkä CSS-latausanimaatio

Pelkkä `Load`-komponentin tuonti riittää, jotta renkaan muotoinen latausanimaatio näkyy. Jos sivulle on jo tuotu `Lg`, sen väripaletti ja lasimainen tausta otetaan käyttöön. Renkaan värin voi myös määrittää `--c-load`-muuttujalla. Komponentti mukautuu automaattisesti järjestelmän asetuksiin, jotka vähentävät dynaamisia tehosteita, eikä siinä ole JS-käyttöajan vientiä.

## Integroinnin keskeiset kohdat

Sijoita `Load`-solmu siihen alueeseen, joka odottaa vastausta. Aseta säiliön `aria-busy`-ominaisuus pyynnön alkaessa ja poista indikaattori sekä palauta ominaisuus pyynnön päätyttyä. Käytä painikkeen sisällä `Load Sm`-komponenttia ja aseta samalla natiivi `disabled`-ominaisuus. Kutsuva osapuoli määrää, milloin painike palautetaan käyttöön.

## Käyttöesimerkki

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Tyylliluokkien kuvaus

- `.Load`: oletusarvoinen `24x24px`-renkaanmuotoinen latausilmaisin
- `.Load.Sm`: kompakti, `16x16px`-kokoinen rivissä tai painikkeessa käytettävä ilmaisin
- `.Load.Big`: huomion kiinnittävä `36x36px`-latausilmaisin
- `.LoadBox` keskittää latausanimaation sisältöalueelle. Sen oletusminimikorkeus on `120px`.
- `.LoadBox.LoadFloat` näyttää latausanimaation näköalan keskellä. Se soveltuu vaiheeseen, jossa ponnahdusikkunan koodi ei ole vielä ladattu eikä sivulla ole vielä ponnahdusikkunasäiliötä. Se ei estä napsautuksia.
