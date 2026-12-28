# Adaptyvus pagrindinio puslapio pirmojo ekrano išdėstymas

Platiame ekrane kairėje pusėje išdėstomi antraštė, aprašymas ir veiksmų mygtukai, dešinėje – logotipas. Siaure ekrane logotipas ir antraštė išdėstomi horizontaliai sucentruoti, aprašymas ir mygtukai – kiekvienas atskiroje eilutėje. Perjungiant išdėstymą, išlaikomi pradiniai mazgai ir animacijos progresas.

## Integravimo pavyzdys

```html
<section class="Hero">
  <div class="HeroRow">
    <img class="HeroMark" src="/logo.svg" alt="">
    <div class="H1 Start">
      <h1>WebC</h1>
      <div class="Brief">Nauja programavimo paradigma, sukurta dirbtiniam intelektui</div>
      <div class="BtnActions">
        <a class="Btn LgBtn Multiline Main" href="/zh/ui">Visos komponentės</a>
        <a class="Btn LgBtn Multiline" href="/zh/doc/dev">Dokumentacija</a>
      </div>
    </div>
  </div>
</section>
```

## Naudojimo ypatumai

- Komponentas teikia tik stilius, montavimo funkcijos kvietimo nereikia. Logotipas gali būti vaizdas arba konteineris su pieškiniu lauku. Sąveiką ir šalinimą užtikrina vartotojas.
- Aprašymą ir veiksmų sritį galima praleisti. Siaure ekrane du mygtukai turi vienodą plotį, vienas mygtukas užima visą veiksmų sritį. Ilgas tekstas gali pernešti į kitą eilutę.
- Šakninėje mazge nustatykite `--hero-title` ir `--hero-title-sm`, kad pataikytumėte antraštės šrifto dydį plataus ir siauro ekrano atvejais. Pagrindinis mygtukas naudoja `--bg-main`.

## Branduolio žodinio logotipo naudojimas

Pridėkite `Branded` šaknies mazgui, naudodami `<h1><span>Prekės pavadinimas</span></h1>`, kad išlaikytumėte pavadinimo tekstą, ir nustatykite `--hero-aspect` kaip logotipo pločio ir aukščio santykį. Logotipo SVG šaltinis importuojamas per JS `?raw` ir perduodamas į [Word3d](../../../Word3d/i18n/zh/README.md); `--hero-word` nebesinaudojamas. Siaure ekrane iš bendro pločio atimamas tarpas, o rezultatas, padalytas iš logotipo pločio ir aukščio santykio, padidinto vienetu, duoda bendrą piktogramos ir logotipo aukštį. Jei aplink piktogramą iš visų keturių pusių yra vienodo dydžio skaidriji laukai, per `--hero-inset` nurodykite vienos pusės lauko proporciją. Plačiame ekrane piktogramos išdėstomos pagal kairėje esančio turinio aukštį, o nepakankamai vietos atveju jų dydis apribojamas. Spausdinant ir priverstinio spalvų režime rodomas originalus pavadinimas.

`--hero-wide` ir `--hero-narrow` atitinkamai valdo didžiausią plačio ekrano teksto srities ir siauro ekrano visos grupės turinio plotį. Aprašyme `--hero-ink` ir `--hero-edge` valdo atitinkamai rašalo ir apatinio krašto spalvą. Šablonas šaknyje, atsižvelgdamas į dabartinio vertimo ilgį, pateikia `--hero-chars` kaip pirminę pirmojo ekrano reikšmę; įjungus `heroView`, tuo pačiu metu montuojamas gryno skripto komponentas [textFit](../../../textFit/i18n/zh/README.md), kuris per neekraninį „canvas" matavimą ir dinaminį programavimą automatiškai apskaičiuoja geriausiai pločiui atitinkantį `--hero-size` kiekvienai kalbai. Kinų pilno pločio ženkliukai – minimaliai 16 pikselių, siaure ekrane – daugiausia 22 pikseliai, platiame ekrane – daugiausia 26 pikseliai; trumpi sakiniai išlyginami didinkant ženkliukų tarpus.

Kai reikia, kad elementas judėtų kartu su piktograma, naudokite [3D logotipo](../../../Word3d/i18n/zh/README.md) pavadinimo struktūrą. Statinį atsarginį vaizdą [Stage3d](../../../Stage3d/i18n/zh/README.md) perduoda per JS ir prijungia pagal poreikį. [3D aprašymas](../../../Text3d/i18n/zh/README.md) kontūrus braižo skaitymo tvarka ir sinchroniškai su logotipu priskiria spalvas. Išjungus dinamines efektus, rodomas originalus tekstas.
