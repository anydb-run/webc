# Monilähteinen komentovaihtopaneeli

Paneeli, joka yhdistää `Tab`-, `Select`-, `Code`- ja `store`-komennot. Tukeaa laskevien vaihtoehtojen upottamista välilehtien otsikoihin, komentojen tulosteen reaaliaikaista synkronointia sekä paikallisten asetusten pysyvää tallennusta.

## Yhdistämisen avainkohdat

Jokaiselle välilehdelle on määritettävä `renderCmd(value)`, joka palauttaa valitun vaihtoehdon mukaisen komentostrengin. Jos alasvetovalikossa ei ole vaihtoehtoja, välitä tyhjä luettelo. Välilehdet ja alasvetovalikot käyttävät kukin omaa erillistä tallennusavaintaan. Kun ulkoiset parametrit muuttuvat, kutsu `refresh()`-metodia laskemaan komennot uudelleen, ja poiston yhteydessä kutsu `unmount()`-metodia.

## Käyttöesimerkki

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'Verkossa'
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      'Paikallinen'
      [
        ['bun', 'bun'],
        ['npx', 'npx']
      ],
      (pm) => (pm === 'bun' ? 'bun x' : pm) + ' @webc.site/cli add Box',
      'sh',
      'pm_key'
    ]
  ],
  'online',
  'tab_key'
)
```

## Parametrit ja palautusarvot

- `dom`: kiinnityskohtana oleva isäntäsolmu
- `tab_li`: välilehtien tuple-lista `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`, jossa `opt_li` on `[[value, label, meta?], ...]` -tuple-lista
- `active_val`: oletusarvoisesti aktivoitavan välilehden avainarvo
- `store_key`: valinnainen välilehden valinnan pysyvää tallennusta varten tarkoitettu avainnimi
- Palauttaa `[setLabels, refresh, unmount]`: välilehtien otsikoiden dynaaminen päivitys, komentosisällön pakotettu päivitys sekä purkamis- ja siivousfunktio
