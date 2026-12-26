# Adaptiva aranĝo de la unua ekrano de la ĉefpaĝo

En larĝa ekrano, la titolo, prezento kaj agobutonoj estas ordigitaj maldekstre, dum la emblemo troviĝas dekstre. En mallarĝa ekrano, la emblemo kaj titolo estas flank-al-flanke centritaj, kaj la prezento kaj butonoj okupas unu linion ĉiu. Dum ŝanĝo de aranĝo, la ekzistantaj nodoj kaj la progreso de la animacioj restas konservitaj.

## Ekzemplo de enkonduko

```html
<section class="Hero">
  <div class="HeroRow">
    <img class="HeroMark" src="/logo.svg" alt="">
    <div class="H1 Start">
      <h1>WebC</h1>
      <div class="Brief">Nova programada paradigmo kreita por artefarita inteligenteco</div>
      <div class="BtnActions">
        <a class="Btn LgBtn Multiline Main" href="/zh/ui">Ĉiuj komponantoj</a>
        <a class="Btn LgBtn Multiline" href="/zh/doc/dev">Dokumentado</a>
      </div>
    </div>
  </div>
</section>
```

## Ĉefaj punktoj pri uzado

- La komponanto provizas nur stilojn; ne necesas voki montadan funkcion. La emblemo povas esti bildo aŭ ujo enhavanta kanvason. La interago kaj purigado estas respondeco de la uzanto.
- Kaj la prezento kaj la agosekcio povas esti preterlasitaj. En mallarĝa ekrano, du butonoj havas egalan larĝon, dum unu butono plenigas la tutan agosekcion. Longaj tekstoj povas esti dividitaj je pluraj linioj.
- Agordu `--hero-title` kaj `--hero-title-sm` ĉe la radika nodo por ĝustigi la tipografian grandecon de la titolo en larĝa kaj mallarĝa ekrano. La ĉefa butono plu uzas `--bg-main`.

## Uzi la vortmarkon

Aldonu `Branded` al la radika nodo, uzu `<h1><span>marka nomo</span></h1>` por konservi la titolan tekston, kaj definu `--hero-aspect` kiel la larĝa-alta proporcio de la vortmarko. La SVG-fonton de la vortmarko oni importas tra JS `?raw` kaj transdonas al [Word3d](../../../Word3d/i18n/zh/README.md); `--hero-word` ne plu uzatas. Sur mallarĝa ekrano de la tuta larĝo forŝovu la interalan spacon kaj dividu per (la vortmarka proporcio + 1), por akiri la komunan altecon de la ikono kaj vortmarko. Se la ikono havas egalan travideblan marĝenon ĉe ĉiuj kvar randoj, uzu `--hero-inset` por indiki la unuflankan marĝenan proporcion. Sur larĝa ekrano la ikonoj ordoniĝas laŭ la alto de la maldekstra enhavo, kaj ilia grandeco limiĝas kiam la spaco ne sufiĉas. En la printa modo kaj forcita kolorreĝimo montriĝas la origina titulo.

`--hero-wide` kaj `--hero-narrow` aparte kontrolas la maksiman larĝecon de la tekstzono sur larĝekrano kaj la maksiman larĝecon de la tuta enhavgropo sur mallarĝekrano. La resumo uzas `--hero-ink` kaj `--hero-edge` por regi la kolorojn de la teksto kaj de la malsupra rando. La ŝablono ĉe la radiknodo, laŭ la longo de la nuna traduko, provizas `--hero-chars` kiel komenca valoro por la unua ekrano; kiam `heroView` estas aktivigita, samtempe montiĝas pura skripta komponanto [textFit](../../../textFit/i18n/zh/README.md), kiu per fora-kanvasa mezuro kaj dinamika programado aŭtomate kalkulas la plej kongruan valoron de `--hero-size` por ĉiu lingvo. Ĉinaj plenvarĝaj signoj havas minimumon de 16 pikseloj; la maksimumo sur mallarĝekrano estas 22 pikseloj, sur larĝekrano 26 pikseloj. Kortaj frazoj aliĝas per intersigna spaco.

Kiam necesas moviĝi kun la ikono, uzu la titolan strukturon de [Spaca vortmarko](../../../Word3d/i18n/zh/README.md). La statan rezervan bildon [Stage3d](../../../Stage3d/i18n/zh/README.md) transdonas tra JS kaj montas ĝin kiam bezonas. [Spaca priskribo](../../../Text3d/i18n/zh/README.md) desegnas la konturon laŭ la legado-ordo kaj la kolorigo sinkroniĝas kun la vortmarko. Kiam oni malŝaltas la dinamikajn efektojn, montriĝas la originala traduko.
