# Hasiera-orriaren lehen pantailako maketa autoegokigarria

Pantaila zabalean, ezkerrean izenburua, azalpena eta akzio-botoiak kokatzen dira, eskuinean, berriz, logotipoa. Pantaila estuan, logotipoa eta izenburua alboz aldera eta erdian jartzen dira; azalpenak eta botoiek lerro propioa dute. Maketa aldatzean, jatorrizko nodoak eta animazioen aurrerapena mantentzen dira.

## Integrazio-adibidea

```html
<section class="Hero">
  <div class="HeroRow">
    <img class="HeroMark" src="/logo.svg" alt="">
    <div class="H1 Start">
      <h1>WebC</h1>
      <div class="Brief">Ahalmen artifizialerako sortutako garapen-paradygama berria</div>
      <div class="BtnActions">
        <a class="Btn LgBtn Multiline Main" href="/zh/ui">Konponente guztiak</a>
        <a class="Btn LgBtn Multiline" href="/zh/doc/dev">Dokumentazioa</a>
      </div>
    </div>
  </div>
</section>
```

## Erabilerako gako-puntuak

- Konponenteak estiloak besterik ez ematen ditu; muntatze-funtziorik deitu behar ez da. Logotipoa irudi bat izan daiteke, edo kanbasa duen kontenatzaile bat. Interakzioa eta garbiketa erabiltzailearen ardura dira.
- Azalpena eta eragiketa-eremua utzi daitezke. Pantaila estuan, bi botoiak zabalera berdina dute, eta botoi bakarrak eragiketa-eremua betetzen du. Testu luzeak lerro-aldaketa egin dezake.
- Errotako nodoan `--hero-title` eta `--hero-title-sm` ezarri, pantaila zabaleko eta estuko izenburuaren letra-tamaina doitzeko. Botoi nagusiak `--bg-main` erabiltzen jarraitzen du.

## Marka-testua erabiltzea

Erradi nodoari `Branded` gehitu, `<h1><span>marka-izena</span></h1>` erabili izenburu testua mantentzeko, eta `--hero-aspect` marka-testuaren alde-erlazioa izan dadin ezarri. Marka-testuaren SVG iturburua JS `?raw` bidez inportatzen da eta [Word3d](../../../Word3d/i18n/zh/README.md)-ri pasatzen zaio; `--hero-word` ez da gehiago erabiltzen. Pantaila estuetan, zabalera totalatik tartea kendu eta marka-testuaren alde-erlazioari bat gehituta zatitu, ikonoaren eta marka-testuaren altuera partekatua lor dezakezan. Ikonoak lau aldeetan berdina den marjina argia badu, `--hero-inset` erabili alde bakar bateko marjina-proportioa zehazteko. Pantaila zabaletan, ikonoa ezkerraldeko edukiaren altuera arabera antolatzen da, eta tamaina mugatzen da espazioa nahikorik ez denean. Inprimatzean eta kolore-maileztatze forzatuan jatorrizko izenburua erakusten da.

`--hero-wide` eta `--hero-narrow` aldagaiek, hurrenez hurren, txinatarreko zabal-pantailako testu-eremua eta txiki-pantailako eduki-taldea osoaren gehienezko zabalera kontrolatzen dituzte. Laburpenak `--hero-ink` eta `--hero-edge` erabiltzen ditu testu-aurpegiaren eta behe-ertzaren koloreak kudeatzeko. Txertakak erro-nodoan `--hero-chars` ematen du lehen pantailako hasierako balio gisa, uneko itzulpenaren luzeera kontuan hartuta; `heroView` gaitzean, [textFit](../../../textFit/i18n/zh/README.md) eskriptu-soil txpurdia ere muntatzen da, pantailez kanpoko kanvas-neurketen eta dinamika programmazioaren bidez automatikoki kalkulatuz hizkuntza bakoitzeko zabalera ondoen egokitzen duen `--hero-size` balioa. Txinatarreko zabalera-osoko karaktereen gutxieneko tamaina 16 pixel da, txiki-pantailako gehienezkoa 22 pixel, eta zabal-pantailako gehienezkoa 26 pixel; labur esaldiek karaktereen arteko espazioarekin lerrokatzen dira.

Ikonoarekin batera mugitu behar bada, [Marka-testu 3D](../../../Word3d/i18n/zh/README.md)ren izenburu-egitura erabili. Ordezko irudi estatikoak [Stage3d](../../../Stage3d/i18n/zh/README.md) JS bidez pasatzen dira eta behar izanez gero erantsi. [Azalpen 3D](../../../Text3d/i18n/zh/README.md) irakurga ordenan marrazten da, marka-testuarekin sinkronizatuta koloreztatuz. Efektu dinamikoak desaktibatzean, jatorrizko itzulpena erakusten da.
