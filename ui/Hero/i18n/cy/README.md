# Dyluniad ystuml gyntaf addadwy tudalen fyn

Ar sgrin eang, safir y teitl, y disgrifiad a'r botymau gweithredu ar y ochr chwith, a'r logo ar y ochr dde. Ar sgrin gyn, canolpwyntir y logo a'r teitl ochr yn ochr, gyda'r disgrifiad a'r botymau pob un yn cymryd llinell ar wahân. Pan newidi'r dyluniad, cadwch y nodedau a chyfnod animeiddiad presennol.

## Enghraifft o gysylltu

```html
<section class="Hero">
  <div class="HeroRow">
    <img class="HeroMark" src="/logo.svg" alt="">
    <div class="H1 Start">
      <h1>WebC</h1>
      <div class="Brief">Paradym newydd datblygu wedi'i chynllunio ar gyfer deallusrwydd artiffisial</div>
      <div class="BtnActions">
        <a class="Btn LgBtn Multiline Main" href="/zh/ui">Pob elfen</a>
        <a class="Btn LgBtn Multiline" href="/zh/doc/dev">Dogfenni</a>
      </div>
    </div>
  </div>
</section>
```

## Pwyntiau allweddol defnydd

- Mae'r elfen yn darparu arddullion yn unig, ac nid oes angen galw swyddogaeth gosod. Gall y logo fod yn lun neu'n gylchyn sy'n cynnwys lliwneb. Mae rhyngweithio a glanhau yn gyfrifoldeb y defnyddiwr.
- Gellir gadael y disgrifiad a'r ardal weithredu allan. Ar sgrin gyn, mae dau boton o'r un lled, ac mae boton unigol yn llenwi'r ardal weithredu. Gellir newid llinell testun hir.
- Gosodwch `--hero-title` a `--hero-title-sm` ar y nod sylfaenol i addasu maint ffont y teitl ar sgrin eang a sgrin gyn. Mae'r prif boton yn dal i ddefnyddio `--bg-main`.

## Defnyddio marc gair brand

Ychwanegwch `Branded` i'r nod gwreiddiol, defnyddiwch `<h1><span>enw brand</span></h1>` i gadw testun y teitl, a gosodwch `--hero-aspect` at anseddiad eang-uchder y marc gair. Mae cod ffynhonnell SVG y marc gair yn cael ei mewnforio drwy `?raw` JS ac yn cael ei drosglwyddo i [Word3d](../../../Word3d/i18n/zh/README.md); nid yw `--hero-word` yn cael ei ddefnyddio mwyach. Ar sgrin wael, tynnwch y bwlch o'r lled cyfan, rhannwch ag anseddiad eang-uchder y marc gair ynghyd ag un, i gael uchder cyffredin yr eicon a'r marc gair. Os oes pad glir o faint hafal ar bob ochr i'r eicon, defnyddiwch `--hero-inset` i nodi cyfran pad un ochr. Ar sgrin lled, trefnir eiconau yn ôl uchder cynhwys chwith, ac fe'u cyfyngir wrth ddim bod digon o le. Bydd argraffu a modd lliw gorfodol yn dangos y teitl gwreiddiol.

`--hero-wide` a `--hero-narrow` yn rheoli lled uchaf ardal destun C.sineg ar sgrin lled a chynnwys y grŵp cyfan ar sgrin fach yn unigol. Mae'r cyflwyniad yn defnyddio `--hero-ink` a `--hero-edge` i reoli colur y llythrennau a'r myw isaf. Mae'r templed yn darparu `--hero-chars` fel gwerth cychwynnol ar gyfer y sgrin gyntai yn ôl hyd y cyfieithiad cyfredol ar y nodd gwreiddiol; pan bydd `heroView` yn gweithreiddio, bydd yn gosod cydran sgript pur [textFit](../../../textFit/i18n/zh/README.md) hefyd, gan ddefnyddio mesuriad canvas i ffwrdd y sgrin a chynllunio dinamig i gyfrifo `--hero-size` sy'n ffitio'r lled orau ar gyfer pob iaith. Lleiaf 16 picel ar gyfer llythrennau C.hin llawn-eang, uchaf 22 picel ar y sgrin fach, uchaf 26 picel ar y sgrin lled, ac mae ymadroddiadau byr yn cydbwyso drwy ofod rhyng-lythrennau.

Pan fod angen i symud gyda'r eicon, defnyddiwch strwyddur teitl [Marc Gair Ddeufain](../../../Word3d/i18n/zh/README.md). Rhoddir ddelwedd wrth gefn statig gan [Stage3d](../../../Stage3d/i18n/zh/README.md) drwy JS ac yn cael ei osod ynghyfeirio â'r anghen. Mae [Dysyniad Ddeufain](../../../Text3d/i18n/zh/README.md) yn tynnu llinellau yn ôl ddeddf darllen, yn lliwio'n gynghyriol â'r marc gair. Ar y cyfer, dangosir y testun gwreiddiol.
