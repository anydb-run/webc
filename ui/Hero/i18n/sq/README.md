# Layout adaptiv për ekranin e parë të faqes kryesore

Në ekranin e gjerë, titulli, përshkrimi dhe butonat e veprimeve vendosen në anën e majtë, ndërsa logotipi vendoset në anën e djathtë. Në ekranin e ngushtë, logotipi dhe titulli vendosen paralelisht, të qendruar, ndërsa përshkrimi dhe butonat zënë secili rreshtin e vet. Gjatë ndërrimit të layout-it, ruhen elementët ekzistues dhe progresi i animacioneve.

## Shembull përdorimi

```html
<section class="Hero">
  <div class="HeroRow">
    <img class="HeroMark" src="/logo.svg" alt="">
    <div class="H1 Start">
      <h1>WebC</h1>
      <div class="Brief">Paradigmë e re e zhvillimit, e krijuar për inteligjencën artificiale</div>
      <div class="BtnActions">
        <a class="Btn LgBtn Multiline Main" href="/zh/ui">Të gjithë komponentët</a>
        <a class="Btn LgBtn Multiline" href="/zh/doc/dev">Dokumentacioni</a>
      </div>
    </div>
  </div>
</section>
```

## Pika kyçe të përdorimit

- Komponentët ofrojnë vetëm stilin; nuk kërkohet thirrja e funksionit të montimit. Logotipi mund të jetë imazh ose anë që përmban një canvas. Interaksioni dhe pastrimi janë përgjegjësi e përdoruesit.
- Përshkrimi dhe zona e veprimeve mund të lihen bosh. Në ekranin e ngushtë, dy butonat kanë gjerësi të barabartë, ndërsa butoni i vetëm zë të gjithë zonën e veprimeve. Tekstet e gjata mund të thyhen në rreshe.
- Në nyjen rrëzore, vendosni `--hero-title` dhe `--hero-title-sm` për të rregulluar madhësinë e shkronjës së titullit në ekranin e gjerë dhe në ekranin e ngushtë. Butoni kryesor përdor `--bg-main`.

## Përdorimi i fjalëmarkës së markës

Shto `Branded` në nyjën rrënjë, ruaj tekstin e titullit me `<h1><span>Emri i markës</span></h1>` dhe vendos `--hero-aspect` si raportin gjerësi-lartësi të shkrimit të markës. Kodi burimor i SVG-ut të shkrimit të markës hyhet me JS `?raw` dhe kalohet te [Word3d](../../../Word3d/i18n/zh/README.md); nuk përdoret më `--hero-word`. Në ekrane të ngushta, zbrito hapësirat nga gjerësia totale dhe pjesëto me raportin gjerësi-lartësi të shkrimit të markës plus një, për të marrur lartësinë e përbashkët të ikonës dhe shkrimit të markës. Nëse ikona ka marje transparente të barabartë në katër anët, përdor `--hero-inset` për të përcaktuar përqindjen e marjes për anë. Në ekrane të gjerë, ikona rreshtohet sipas lartësisë së përmbajtjes në të majtë dhe madhësia kufizohet kur hapësira nuk mjafton. Modet e printimit dhe ngjyrave të detyruara shfaqin titullin origjinal.

`--hero-wide` dhe `--hero-narrow` kontrollojnë gjerësinë maksimale të zonës së tekstit në ekran të gjerë për kinezisht dhe gjerësinë maksimale të të gjithë përmbajtjes së grupit në ekran të ngushtë. Përshkrimi përdor `--hero-ink` dhe `--hero-edge` për ngjyrën e sipërfaqes së shkrimit dhe të skajit poshtë. Skeda ofron në nyjen rrënjë `--hero-chars` si vlerë fillestare për ekranin e parë, sipas gjatësisë së përkthimit aktual; kur aktivizohet `heroView`, lidhet gjithashtu komponenti i skriptit të pastër [textFit](../../../textFit/i18n/zh/README.md), i cili duke përdorur matje me kanvas jashtë ekrani dhe programim dinamik llogaris automatikisht `--hero-size` më të përshtatshëm për gjerësinë për çdo gjuhë. Karakterët plotë të kinezishtes kanë minimum 16 pikselë, maksimum 22 pikselë në ekran të ngushtë dhe maksimum 26 pikselë në ekran të gjerë; frazat e shkurta përputhen me hapësirë midis shkrimeve.

Kur duhet të lëvizë me ikonën, përdor strukturën e titullit të [shkrimit tre-dimensional të markës](../../../Word3d/i18n/zh/README.md). Imazhi statik i rezervuar kalohet nga [Stage3d](../../../Stage3d/i18n/zh/README.md) me JS dhe montohet sipas nevojës. [Përshkrimi tre-dimensional](../../../Text3d/i18n/zh/README.md) vesh konturet sipas rendit të leximit dhe mbush me ngjyrë në sinkronizim me shkrimin e markës. Kur efektet dinamike janë të çaluar, shfaqet përkthimi origjinal.
