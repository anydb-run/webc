# Kuvakkeeseen synkronoitu kolmiulotteinen merkkityyppi

Osuu WebGPU-laitteen, osoitinyksön ja kehassyklin päälogon kanssa. Logonimi ja lyhyttoteus piirretään synkronoituina viivauksina: aluksi kakkosisoisin sijoitetaan 2D-alustukseen. Alustus jää paikoilleen, ja keskikerroksen välilevy sekä korkeampi yläkerroksen kolmiulotteinen kehys nostetaan tyhjällä rungon. Ne täytetään sitten hitaasti vaiheviivein. Kun elementit palautuvat paikoilleen, alustus fadeaa pois. Kun osoittimen tai koskistuksen kohde on mikä tahansa rivi, kahden rivin samat kohdat liikkuvat yhdessä, ja logo kääntyy mukana.

```pug
.HeroRow
  .Stage3d.Logo3d.HeroMark(aria-hidden="true")
    canvas
  .H1
    h1.Stage3d.Word3d
      canvas(aria-hidden="true")
      span WebC
    .Brief= t.brief
```

```js
import word_svg from '../../ui/Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../../ui/Logo3d/js/const.js'

const unmount = Logo3d(mark, Word3d(track, word_svg, WORD_THEME))
```

Määritä vanhemmalle säiliölle vain `--hero-aspect` (kehysen leveys–korkeus-suhde). Logonimen SVG-lähdekoodi importoidaan JavaScriptiin `?raw`-lisämäärällä; värit ja viivapaksuus siirretään `theme`-parametrilla, ja `--hero-word`-muuttujaa ei enää käytetä. Otsikon ja lyhyttoteuksen asettelusta: ks. [Hero](../../../Hero/i18n/zh/README.md).

- SVG-kirjainten vaatimukset: Yhdistä kaikki kirjaimet vasemmalta oikealle yhteen polkuun, kirjainaukko tiiviisti ulkoreunan viereen, vain absoluuttiset koordinaatit `M/L/H/V/Q/Z` ja sulje polku, vaakasuunnassa alueet eivät päällekkäin. Käytä 0 %, 55 % ja 100 % kolmiportaan pystysuuntaista gradienttia; ensimmäisessä `<use>`-elementissä `y`-arvo määrää puristuksen leveyden ja sivuseinän värin, toisessa piirretään kirjaimen pinta, kaikki värit kuusinumeroisina heksadesimaalivärikoodina.
- Synkronointifunktio `track(out, pose)`: kirjoittaa [merkki-parametrien](../../../wgpu/draft/letter.js) määrittämät siirtymät ja palauttaa [3D-yleiskatsauksen](../../../Text3d/i18n/zh/README.md) edistymisen (0–1).
- [Muotoutumisen edistyminen](../../js/form.js) kutsuu oletusarvoisesti `form(out, t)`, jossa `t` on kokonaaisedistyminen 0:sta 1:een. Kun kuvakkeen kokoamis- tai purkutoiminto on seurattava, kutsuta [kokoamisfunktioita](../../js/assembly.js) `stack(out, gap, spacer, layer, frame, fill)` ja `assembly(out, time, paper, face, written = 1)`. `assembly` palauttaa arvon `FORM`, jonka voi siirtää suoraan 3D-yleiskatsaukseen synkronoidakseen kirjoituksen. `written` määrää kirjoittamisen valmiutushetken.
- `HATCH` ohjaa pohjaluonnoksen viistoviivoituksen edistymistä, `GAP` ja `SPACER` ohjaavat keskikerroksen tiiviitekkeen välistä ja täyttöä, `FRAME` ohjaa ylemmän kerroksen reiällisen rungon paksuutta ilman viistoviivoitusta, `FILL` ohjaa päänestepintaa ja `LAYER` ohjaa merkin pinnan etäisyyttä pohjaluonnoksesta. [Projektioparametrien](../../js/projection.js) `CLEARANCE`-arvo lisää vain pääotsikon leijailukorkeutta, yksikkö on merkkikorkeus.
- `SWEEP` ohjaa taitosten leviämistä. `PULL`, `DUST` ja `CLOCK` ohjaavat ikonan puolella vaikuttavia voimia ja hiukkasia; levossa ne ovat nollia.
- Logonimi ja kolmiulotteinen lyhyttoteus tukevat rinnakkaisen alustuksen; toimitus pysäytetään kun parametrit vakiintuvat. Dynaamisten efekttien sammutettaessa, siirryttäessä ulos näkymästä tai laitteen poistuessa käytöstä piilotetut glyphit ja täysi lyhyttoteus palautetaan.
