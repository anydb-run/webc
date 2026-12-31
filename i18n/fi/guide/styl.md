# Tyyli- ja saumattoman suunnittelun standardit

Perustu [Lg](../../../ui/Lg/)-suunnittelutokeneihin, [Bg](../../../ui/Bg/)-saumattomaan kankaaseen sekä [Btn](../../../ui/Btn/)-painikejärjestelmään. Pidä tyyli yksinkertaisena ja komponentteja uudelleenkäytettävänä, äläkä kirjoita sävyjä tai mittoja uudelleen käsin.

## 1. Perustyylikomponenttien ja muuttujatokenien uudelleenkäyttö

- Useita paikkoja käytettävät väri-, sävynsiirtymä- ja asetelmaparametrit määritellään ensisijaisesti `Lg`-moduulin `:root`-tasossa ytimekkäästi ydinmuuttujina (varmistusarvojen mukana, jotta yksittäisiä komponentteja voidaan esikatsella itsenäisesti); vain yhdelle komponentille tarkoitettu paikallinen visuaalinen arvo kirjoitetaan suoraan komponentin `_.styl`-tiedostoon:
  - Värikerrokset: `var(--c-ink, #111)`, `var(--c-txt, #333)`, `var(--c-sub, #666)`, `var(--c-meta, #86868b)`, `var(--c-line, #00000014)`
  - Korostus- ja palautevärit: `var(--c-main, #0071e3)`, `var(--c-ok, #0a7c50)`, `var(--c-err, #dc2626)`
  - Pinnat ja otsikkopalkit: `var(--bg-glass)`, `var(--bg-main)`, `var(--bg-head)`, `var(--sh-head)`
  - Asetelmarytmi: `var(--w-max)`, `var(--pad-x)`, `var(--inset-x)`, `var(--sp-sec)`
- Yhdenmukaista painiketyyliä määritellään JS:ssä komennolla `import '../Btn/_.js'` ja luokkanimiä käytetään uudelleen. Painikkeiden mittoja tai taustoja ei saa ylikirjoittaa liiketoimintakomponenteissa tai tiedostossa `demo/_.styl`:
  - `.Btn` / `.Btn.Main` / `.Btn.Err`: tavalliset, päävärillä varustetut ja varoituspainikkeet
  - `.BtnC`: `44x44px` pyöreä kelluva työkalupainike (käytetään `Back`-, `I18nBtn`- ja `SearchBtn`-komponenteissa yhdessä)
  - `.BtnIco`: `32x32px` rivissä oleva kuvakepainike (automaattinen `flex-shrink: 0` estää puristuksen ja rivinvaihdon)
- Käytä sivujen tai yksittäisten komponenttien testauskäyttöön JS:n kautta komennolla `import '../Bg/_.js'` saumatonta silkkistä pehmeän valon kangasta. Älä kopioi ja liitä sävytaustoja.

## 2. Toimialueet ja luokkanimien ristiriitojen välttäminen

- Kirjoita kaikki tyylit komponentin oman juuriluokan alle (esimerkiksi `.Card`, `.Tab` tai `.Box`).
- Komponentin sisäisten alkuviitteiden luokkanimien ei saa olla samannimisiä muiden komponenttien juuriluokkien kanssa, jotta tyylit eivät sekoitu komponentteja yhdistettäessä:
  - `Box`-ponnahdusikkunan sisältöelementti käyttää luokkaa `.BoxCard`, jotta se ei ole samanniminen kuin `Card`-komponentin `.Card`
  - `Tab`-välilehtipalkki käyttää luokkaa `.TabNav`, jotta se ei ole samanniminen kuin `Nav`-komponentin `.Nav` (välttääkseen `pointer-events: none`-periytymisen)
  - `Scroll`-esittelykohde käyttää luokkaa `.Item`, jotta se ei ole samanniminen kuin `.Card`
- Älä käytä tiedostoissa `_.styl` tai `demo/_.styl` komponenttien välisiä `@import`-komentoja. Riippuvat tyylit tuodaan automaattisesti JS:n kautta komennolla `import '../Other/_.js'`.

## 3. Saumattoman nestemäisen lasin suunnitteludetailit

- Poista suuret valkoisten laatikoiden lomitus: sijoita sisältö suoraan `Bg`-virtaavaan kankaaseen, äläkä käytä painavia valkoisia paneeleja tai koko leveyttä kattavia valkoisia yläpalkkeja.
- Avattavissa valikoissa käytetään [Select](../../../ui/Select/)-komponentin mukautettua sumeavaa lasikerrosta `.SelMenu`, jotta selainomaisen `<select>`-valikon musta kehys ei näy suoraan ja rikoisi visuaalista ilmettä.
- Mobiili- ja kohdistusdetailit:
  - Hakuponnahdusikkunan luettelokontrollerin `.CardLi` ja yläosan syöttökentän `.SearchHead` vasemmat ja oikeat reunat on kohdistettava täsmälleen yhteen
  - Mobiilissa hakuponnahdusikkuna kohdistetaan yläreunaan ohjaimen välttämiseksi, ja syöttökentän fonttikoko on vähintään `16px`, jotta iOS ei suurenna sitä automaattisesti
  - Kapeilla näytöillä ruudukko muuttuu automaattisesti yhdeksi sarakkeeksi, jotta sivun `scrollWidth <= innerWidth`

## 4. Stylus-, fontti- ja resurssikirjoitusvaatimukset

- Yleisten komponenttien ja `demo/`-kansion `.styl`-tiedostoissa ei saa määrittää `font-family`-ominaisuutta; koko sivuston online-muuttuvat fontit sisällytetään yhtenäisesti [site.nt](../../../site/site.nt)-moduulin `css:`-kentän kautta (oletus: ladataan `18s`-fonttipaketin `t`-sans-serif- ja `c`-monospace-kirjasimet). [Bg](../../../ui/Bg/)-moduuli määrittää `@layer base`-kerroksen kautta yhtenäisesti koko sivuston fontin, lomakeelementtien fonttinperinnän sekä `.Mono`-monospace-työkaluluokan (monospace-esitys tai -syöttö edellyttää aina `Mono`-luokan käyttämistä tai `<code>`-/`<pre>`-elementin käyttämistä).
- Kirjoita standardin mukaisia CSS-ominaisuuksia ilman käsin kirjoitettuja `-webkit-`-etuliitteitä. Tyylityksikköjen osalta käytä yksinomaan `px`-yksikköä (`rem`, `em`, `pt` ja `cm` ovat kiellettyjä; poikkeukset ovat prosenttiosuudet `%` sekä näytön rajoitteet `dvh`/`vw`). Käytä pikselikokoa mahdollisuuksien mukaan kokonaislukuna. `bun i` asentaa automaattisesti gitin `pre-commit`-koukun, joka tarkistaa lähetyksen yhteydessä muokatut `.styl`-/`.css`-tiedostot ja ilmoittaa sääntöjä rikkovista yksiköistä.
- Käytä Styluksessa vain perusindentaatiota ja muuttujia. Mukautetut funktiot ja monimutkaiset mixinit ovat kiellettyjä.
- Yleiset V-nuolet, rasti- ja pyöreät tyhjennyskuvakkeet tarjoaa `Lg`. Niiden käyttämiseen käytetään vastaavasti `var(--ico-chevron)`, `var(--ico-check)` ja `var(--ico-clear)`. Säädä suuntaa, kokoa ja väriä CSS:llä. Nuoli osoittaa oletusarvoisesti oikealle; palautus- ja etenee-nappulat on mukautettava oikealta vasemmalle suuntautuvaan kieliasetukseen.
- Staattiset kuvakkeet sijoitetaan polkuun `ui/<Comp>/svg/` ja esittelyyn tarkoitetut kuvakkeet polkuun `demo/svg/`. Tyylit viittaavat tiedostoihin muodossa `url('./svg/name.svg')`. Värikuvakkeet toteutetaan ominaisuudella `background-image` ja tekstin mukaisesti värinsä muuttavat kuvakkeet ominaisuuksilla `mask-image` ja `background-color currentColor`. JS vaihtaa ainoastaan luokkanimeä tai dynaamisia geometrisia parametreja.

## 5. SVG-puristus ja jakelu

- Kun tässä arkistossa ajetaan `bun i`, `pre-commit`-koukku asennetaan automaattisesti. Lähetyksen yhteydessä SVGO puristaa ainoastaan väliaikaisesti tallennetut SVG-tiedostot ja säilyttää elementtien ID:t sekä itsenäiset polut. Jos samassa tiedostossa on vielä tallentamattomia muutoksia, koukku päivittää ainoastaan välimuistin. SVGO:ta ei suoriteta kehityksen, koontien eikä selaimen suoritusympäristön yhteydessä.
- Viittaa SVG-tiedostoihin suoraan ilman käsin kirjoitettua Base64-koodausta tai merkkien escapeausta. Koontityökalu koodaa sisäiset grafiikat tekstimuotoiseksi Data URL -osoitteeksi, escapeaa esimerkiksi värin `#`-merkit ja koon `%`-merkit sekä säilyttää tiedostonimen jälkeisen `#id`-osion.
- `webc dl` säilyttää SVG-tiedostot ja suhteelliset polut. `webc pub` sisällyttää yksittäiselle komponentille omistetut grafiikat suoraan komponentin tyyleihin. Kun useat komponentit viittaavat samaan grafiikkaan, luodaan jaettu `svg/<hash>.js`-tiedosto, jonka kyseiset komponentit tuovat.
- Verkkosivustolla sisällytetään oletusarvoisesti enintään 4 KiB:n kokoiset SVG-tiedostot; suuremmat grafiikat tuotetaan erikseen. Toistuvat sisällytetyt grafiikat jaetaan CSS-muuttujien avulla. Offline-sovellus pakkaa grafiikat `app.js`-tiedostoon.
