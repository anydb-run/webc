# Adaptīvs sākumlapas pirmā ekrana izkārtojums

Plašā ekrānā kreisajā pusā izvietoti virsraksts, apraksts un darbības pogas, labajā pusā — logotips. Šaurā ekrānā logotips un virsraksts atrodas blakus, centrēti, apraksts un pogas katrā savā rindā. Pārslēdzot izkārtojumu, saglabā sākotnējos mezglus un animācijas gaitu.

## Integrācijas piemērs

```html
<section class="Hero">
  <div class="HeroRow">
    <img class="HeroMark" src="/logo.svg" alt="">
    <div class="H1 Start">
      <h1>WebC</h1>
      <div class="Brief">Jauns izstrādes paradigms, radīts mākslīgajam intelektam</div>
      <div class="BtnActions">
        <a class="Btn LgBtn Multiline Main" href="/zh/ui">Visi komponenti</a>
        <a class="Btn LgBtn Multiline" href="/zh/doc/dev">Dokumentācija</a>
      </div>
    </div>
  </div>
</section>
```

## Lietošanas pamatnoteikumi

- Komponente nodrošina tikai stilus, nav jāizsauc montāžas funkcija. Logotips var būt attēls vai konteiners ar hola. Interakciju un tīrīšanu nodrošina izmantotājs.
- Apraksts un darbību zona var tikt izlaisti. Šaurā ekrānā divas pogas ir vienādas platumā, viena poga aizpilda visu darbību zonu. Garais teksts var pāriet uz nākamo rindu.
- Saknes mezglā iestatiet `--hero-title` un `--hero-title-sm`, lai pielāgotu virsraksta fonta lielumu plašajā un šaurajā ekrānā. Galvenā poga izmanto `--bg-main`.

## Lietojot zīmola vārdzīmolu

Pievienojiet saknes mezulam `Branded`, izmantojiet `<h1><span>zīmola nosaukums</span></h1>`, lai saglabātu galvenes tekstu, un iestatiet `--hero-aspect` uz zīmola platuma un augstuma attiecību. Zīmola SVG avota kods tiek importēts ar JS `?raw` un nodots [Word3d](../../../Word3d/i18n/lv/README.md); `--hero-word` vairs netiek izmantots. Šaurā ekrānā no kopējā platuma atņem starpumu, dala ar zīmola platuma un augstuma attiecību plus viens, iegūstot kopējo augstumu ikonai un zīmolam. Ja ikonai visās četrās malās ir vienāda izmēra caurspīdīga atstarpe, ar `--hero-inset` norādiet vienas malas atstarpes daļu. Platā ekrānā ikonas tiek izkārtotas atbilstoši kreisās puses satura augstumam, un, ja vietas nepietiek, izmērs tiek ierobežots. Drukāšanas un piespiedu krāsu režīmā tiek parādīta sākotnējā galvene.

`--hero-wide` un `--hero-narrow` atsevišķi nosaka maksimālo platumu — attiecīgi kinesiskajam teksta laukam plašajā ekrānā un visai satura grupai šaumā ekrānā. Ievadā `--hero-ink` un `--hero-edge` nosaka zīmju un apakšējās malas krāsu. Šablona saknes mezglā, balstoties uz pašreizējā tulkojuma garumu, tiek sniegts `--hero-chars` kā sākotnējā vērtība pirmajam ekrānam; iekļaujot `heroView`, vienlaikus tiek pievienots tīra skripta komponents [textFit](../../../textFit/i18n/zh/README.md), kas, izmantojot neapskatāma audekla mērījumu un dinamisko programmēšanu, automātiski nosaka katrai valodai platumam vispiemērotāko `--hero-size`. Kinesiskajiem pilna platuma zīmēm minimālais izmērs ir 16 pikseļi, šaumā ekrānā maksimālais — 22 pikseļi, plašajā ekrānā — 26 pikseļi; īsos teikumos izlīdzināšana tiek panākta ar starpzīmju atstarpēm.

Kad nepieciešama kustība kopā ar ikonu, izmantojiet [3D zīmola](../../../Word3d/i18n/lv/README.md) galvenes struktūru. Statisko rezerves attēlu [Stage3d](../../../Stage3d/i18n/lv/README.md) nodod ar JS un pievieno pēc nepieciešamības. [3D ievadu](../../../Text3d/i18n/lv/README.md) zīmē kontūru lasīšanas secībā un sinhroni ar zīmolu iekrāso. Izslēdzot dinamiskos efektus, tiek parādīts oriģinālais tulkojums.
