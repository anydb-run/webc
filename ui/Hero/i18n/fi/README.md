# Responsiivinen etusivun ensinäkymäasettelu

Levällä ruudulla otsikko, esittely ja toimintopainikkeet sijoittuvat vasemmalle ja logo oikealle. Kapealla ruudulla logo ja otsikko sijoittuvat vierekkäin keskelle, ja esittely sekä painikkeet ovat omilla riveillään. Asettelun vaihdossa alkuperäiset solmut ja animaatioiden eteneminen säilytetään.

## Liitäntäesimerkki

```html
<section class="Hero">
  <div class="HeroRow">
    <img class="HeroMark" src="/logo.svg" alt="">
    <div class="H1 Start">
      <h1>WebC</h1>
      <div class="Brief">Uusi kehitysparadigma tekoälyä varten</div>
      <div class="BtnActions">
        <a class="Btn LgBtn Multiline Main" href="/zh/ui">Kaikki komponentit</a>
        <a class="Btn LgBtn Multiline" href="/zh/doc/dev">Dokumentaatio</a>
      </div>
    </div>
  </div>
</section>
```

## Käyttöhuomioita

- Komponentit tarjoavat vain tyyliä, eikä asennusfunktiota tarvitse kutsua. Logo voi olla joko kuva tai konteneri, joka sisältää canvas-elementin. Vuorovaikutuksen ja siivouksen toteutuksesta vastaa käyttäjä.
- Esittely- ja toiminta-alueet voidaan jättää pois. Kapealla ruudulla kaksi painiketta ovat samankokoisia leveydeltään, ja yksittäinen painike täyttää toiminta-alueen. Pitkät tekstit voi kääriä usealle riville.
- Aseta juursolmuun muuttujat `--hero-title` ja `--hero-title-sm` säätämään otsikon fonttikokoa leveällä ja kapealla ruudulla. Pääpainike perii värinsä muuttujasta `--bg-main`.

## Brändimerkin käyttö

Lisää juursolmuun luokka `Branded` ja säilytä otsikkoteksti rakenteella `<h1><span>merkinimi</span></h1>`. Aseta `--hero-aspect` merkin leveyssuhteeksi. Merkin SVG-lähdekoodi tuodaan JS:n `?raw`-tuonnilla ja luovutetaan [Word3d](../../../Word3d/i18n/zh/README.md):lle; `--hero-word`-muuttujaa ei enää käytetä. Kapeilla näytöiltä välit vähennetään kokonaislevystä, ja tulos jaetaan (merkin leveyssuhde + 1):llä, jolloin saadaan ikonin ja merkin yhteinen korkeus. Jos ikonicella on tasalevyinen läpinäkyvä marginaali kaikilla puolilla, määritä yksipuolisen marginaalin osuus muuttujalla `--hero-inset`. Laajoilla näytöillä ikoni sijoitetaan vasemmanpuoleisen sisällön korkeuden mukaan ja sen koko rajataan, jos tilaa ei riitä. Tulostuksessa ja pakotetussa väritilassa näytetään alkuperäinen otsikko.

Muuttujat `--hero-wide` ja `--hero-narrow` määrittävät kiinankielisen tekstialueen enimmäisleveyden laajalla näytöllä ja koko sisältöryhmän enimmäisleveyden kapealla näytöllä. Yhteenvetossa `--hero-ink` ja `--hero-edge` hallitsevat tekstivärin ja alareunan värin. Mallipohja määrittää juurisolmessa muuttujan `--hero-chars` ensimmäisen näytön alkuarvoksi nykyisen käännöksen pituuden mukaan; kun `heroView` otetaan käyttöön, siihen liitetään myös puhtaan skriptin komponentti [textFit](../../../textFit/i18n/zh/README.md), joka laskee erillisen kankaan mittauksen ja dynaamisen ohjelmoinnin avulla jokaiselle kielelle parhaiten leveyteen sopivan muuttujan `--hero-size`. Kiinankielisten täysleveyksisten merkkien minimikoko on 16 pikseliä, kapean näytön enimmäiskoko 22 pikseliä ja laajan näytön enimmäiskoko 26 pikseliä; lyhyet virkeet tasataan merkkivälillä.

Kun otsikon tulee liikkua ikonin mukana, käytä [3D-merkki](../../../Word3d/i18n/zh/README.md):n otsikkorakennetta. Staattinen varakuva luovutetaan [Stage3d](../../../Stage3d/i18n/zh/README.md):n kautta JS:llä ja liitetään tarvittaessa. [3D-esittely](../../../Text3d/i18n/zh/README.md) piirtää viivat luettavuusjärjestyksessä ja värittää merkin synkronissa. Kun dynaamiset efektit on poistettu käytöstä, näytetään alkuperäinen käännös.
