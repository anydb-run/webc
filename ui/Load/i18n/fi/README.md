# Pelkkä CSS-latausanimaatio

`Lg`-suunnittelutunnisteisiin perustuva kevyt, pelkillä tyyleillä toteutettu rengasmainen latausanimaatiokomponentti. Oletusarvoisesti se käyttää hillittyä, neutraalia harmaasävyistä palettia (mikä voi korvata `--c-load`-muuttujalla), ja se mukautuu automaattisesti animaatioiden vähentämistä koskeviin asetuksiin. Ei sisällä JS-käyttöajan tuontia.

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
- `.LoadBox`: keskelle sijoitettu paikanvarauskontainer (oletusarvoinen vähimmäiskorkeus `120px`), jota käytetään usein paikan varaamiseen ennen epäsynkronisen sisällön lataamista
