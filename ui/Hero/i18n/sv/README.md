# Responsiv startsidess hero-vy

På breda skärmar placeras titel, beskrivning och åtgärdsknappar till vänster samt logotyp till höger. På smala skärmar visas logotyp och titel centrerade i en rad, medan beskrivning och knapp var tar en egen rad. Vid layoutväxling behålls befintliga noder och animationsprogress.

## Integrationsexempel

```html
<section class="Hero">
  <div class="HeroRow">
    <img class="HeroMark" src="/logo.svg" alt="">
    <div class="H1 Start">
      <h1>WebC</h1>
      <div class="Brief">En ny utvecklingsparadigm skapad för artificiell intelligens</div>
      <div class="BtnActions">
        <a class="Btn LgBtn Multiline Main" href="/zh/ui">Alla komponenter</a>
        <a class="Btn LgBtn Multiline" href="/zh/doc/dev">Dokumentation</a>
      </div>
    </div>
  </div>
</section>
```

## Viktiga punkter

- Komponenten tillhandahåller enbart stilar; ingen monteringsfunktion behöver anropas. Logotypen kan vara en bild eller en behållare med canvas. Interaktion och rensning ligger på användarsidan.
- Beskrivning och åtgärdsområde kan båda utelämnas. På smala skärmar har två knappar lika bredd, och en enda knapp fyller hela åtgärdsområdet. Lång text kan brytas.
- Ange `--hero-title` och `--hero-title-sm` på rotknuten för att justera titelförstorningen på breda respektive smala skärmar. Huvudknappen följer `--bg-main`.

## Använda varumärkeslogotyp

Lägg till `Branded` på rot noden, använd `<h1><span>Märkesnamn</span></h1>` för att bevara titeltexten, och sätt `--hero-aspect` till logotypens breddhöjdsförhållande. Logotypens SVG-källkod importeras via JS `?raw` och skickas till [Word3d](../../../Word3d/i18n/zh/README.md), `--hero-word` används inte längre. På smalskärmar subtraheras marginaler från totalbredden och resultatet divideras med logotypens breddhöjdsförhållande plus ett för att erhålla den gemensamma höjden för ikon och logotyp. Om ikonen har lika stor genomskinlig marginal på alla fyra sidor anges marginalens andel per sida med `--hero-inset`. På vidskärmar arrangeras ikonen efter vänsterkolumnens innehållshöjd och dess storlek begränsas när utrymmet är begränsat. I tryckläge och tvingat färgläge visas den ursprungliga titeln.

`--hero-wide` och `--hero-narrow` styr var sin maximala bredd – det breda kinesiska textområdet respektive innehållet i den samlade gruppen på smala skärmar. Introduktionstexten använder `--hero-ink` och `--hero-edge` för att styra färg på texten respektive kanten. Mallen tillhandahåller `--hero-chars` som initialvärde för första visningen, anpassat efter aktuell översättningens längd, i rotknappen; när `heroView` aktiveras monteras även den rena skriptkomponenten [textFit](../../../textFit/i18n/zh/README.md), som via offscreen-canvas-mätning och dynamisk programmering automatiskt beräknar den mest breddanpassade `--hero-size` för respektive språk. Fullbredda kinesiska tecken har minsta storlek 16 pixlar, max 22 pixlar på smala skärmar och 26 pixlar på breda skärmar; korta fraser justeras med mellanrum mellan tecknen.

När rörelse tillsammans med ikonen krävs används titelstrukturen från [3D-logotyp](../../../Word3d/i18n/zh/README.md). Den statiska reservbilden skickas in via JS av [Stage3d](../../../Stage3d/i18n/zh/README.md) och monteras efter behov. [3D-presentation](../../../Text3d/i18n/zh/README.md) ritas i läsordning och färgläggs i takt med logotypen. När dynamiska effekter är avstängda visas den ursprungliga översättningen.
