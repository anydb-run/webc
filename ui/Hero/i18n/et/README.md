# Kohanduv esilehe algvaate paigutus

Laiekraanil paigutatakse vasakule pealkiri, lühikiri ja teo nupud ning paremale logo. Kitsaekraanil asetatakse logo ja pealkiri kõrvuti keskele, lühikiri ja nupud paigutatakse igaüks eraldiseisvale real. Paigutuse vahetamisel säilitatakse olemasolevad sõlmud ja animatsiooni edasiminek.

## Integreerimise näide

```html
<section class="Hero">
  <div class="HeroRow">
    <img class="HeroMark" src="/logo.svg" alt="">
    <div class="H1 Start">
      <h1>WebC</h1>
      <div class="Brief">AI-leks loodud uus arendusparadigm</div>
      <div class="BtnActions">
        <a class="Btn LgBtn Multiline Main" href="/zh/ui">Kõik komponendid</a>
        <a class="Btn LgBtn Multiline" href="/zh/doc/dev">Dokumendid</a>
      </div>
    </div>
  </div>
</section>
```

## Kasutamise põhipunktid

- Komponent pakub ainult stiile, kinnitamisfunktsiooni kutsumist ei ole vaja. Logo võib olla pilt või konteiner, mis sisaldab kanvasse. Interaktsioon ja puhastamine on kasutaja vastutusel.
- Lühikiri ja teopala saavad olla ärajäetud. Kitsaekraanil on kaks nuppu sama laiune ning üks nupp hõlmab kogu teopala. Pikka teksti saab ritta murda.
- Määra juursõlmel `--hero-title` ja `--hero-title-sm`, et reguleerida pealkirja tekstisuurust laia- ja kitsaekraani jaoks. Pea-nupp kasutab edasi muutujat `--bg-main`.

## Brändi sõnamärgi kasutamine

Lisa juursõlmule `Branded`, kasuta `<h1><span>kaubamärgi nimi</span></h1>` peatexti säilitamiseks ja määra `--hero-aspect` väärtuseks sõnamärgi kuvasuhe. Sõnamärgi SVG allikakood importitakse JS-i `?raw` kaudu ja edastatakse [Word3d](../../../Word3d/i18n/zh/README.md)-ile; `--hero-word` ei kasutata enam. Kitsal ekraanil lahutatakse kogulaiusest vahekaugused, jagatakse tulem sõnamärgi kuvasuhte ja ühe summaga ning saadakse ikooni ja sõnamärgi ühine kõrgus. Kui ikooni neljal küljel on võrdne läbipaistev ääreala, määra `--hero-inset` väärtuseks ühe ääre murrang. Laiakujulisel ekraanil paigutatakse ikoon vasakpoolse sisu kõrguse järgi, piirates mõõtu ruumi puudumisel. Trükkimisrežiimis ja sunnitud värvirežiimis kuvatakse algne pealkiri.

`--hero-wide` ja `--hero-narrow` määravad vastavalt laiakujunduse tekstipiirkonna ja kitsaskujunduse sisurühma maksimaalse laiusu. Sissejuhatus kasutab `--hero-ink` ja `--hero-edge` märgi ning alumise serva värvi määramiseks. Mall määrab juurmesendil praeguse tõlke pikkuse põhjal `--hero-chars` väärtuse esimese vaate algväärtuseks; `heroView` aktiveerimisel kinnitatakse lisaks puhas skriptikomponent [textFit](../../../textFit/i18n/zh/README.md), mis ekraanivälise kanvasi mõõtmise ja dünaamilise programmeerimise abil arvutab iga keele jaoks laiale kõige paremini sobiva `--hero-size` väärtuse. Hiina täislaiuse tähed on vähemalt 16 pikslit, kitsasel ekraanil maksimaalselt 22 pikslit ja laial ekraanil maksimaalselt 26 pikslit; lühemad laused joondatakse tähevahedega.

Kui ikooniga peab liikuma ka pealkiri, kasuta [ruumilise sõnamärgi](../../../Word3d/i18n/zh/README.md) pealkirje struktuuri. Staatilise varupildi edastab [Stage3d](../../../Stage3d/i18n/zh/README.md) JS kaudu ning lisatakse vajadusel. [Ruumiline tekst](../../../Text3d/i18n/zh/README.md) joonistatakse kontuuri lugemiskaanes ning värvidakse sõnamärgiga sünkroonis. Kui dünaamilised efektid on keelatud, kuvatakse algne tõlgetekst.
