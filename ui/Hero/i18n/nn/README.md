# Responsivt utlegg for startskjerme på hovesida

På vid skjemebredd blir tittel, kort omtale og handlingstknappar plassert på venstre side, medan merket kjem på høgre side. På smal skjemebredd blir merke og tittel sentrerte side om side, og kort omtale og knappar får kvar sin rekkje. Ved skifting av utlegg vert opphavlege noder og animasjonsgang verande.

## Integrasjonseksempel

```html
<section class="Hero">
  <div class="HeroRow">
    <img class="HeroMark" src="/logo.svg" alt="">
    <div class="H1 Start">
      <h1>WebC</h1>
      <div class="Brief">Eit nytt utviklingsparadigme for kunstig intelligens</div>
      <div class="BtnActions">
        <a class="Btn LgBtn Multiline Main" href="/zh/ui">Alle komponentar</a>
        <a class="Btn LgBtn Multiline" href="/zh/doc/dev">Dokumentasjon</a>
      </div>
    </div>
  </div>
</section>
```

## Brukspunkt

- Komponenten gjev berre stil, utan å krevje ei monteringstekstfunksjon. Merket kan vere eit bilete eller ein behaldar med lerret. Interaksjon og rydding er brukarens ansvar.
- Kort omtale og handlingsområde kan begge utelattast. På smal skjemebredd får to knappar lik breidde, medan éin knapp fyller heile handlingsområdet. Lang tekst kan deleseg på fleire linjer.
- Set `--hero-title` og `--hero-title-sm` på rotnodden for å justere skriftstorleiken på tittelen for vid og smal skjemebredd. Hovudknappen bruker `--bg-main`.

## Bruk av merkeordmerke

Legg til `Branded` på rotnoden. Bruk `<h1><span>merkenamn</span></h1>` for å behalde tittelteksten og setje `--hero-aspect` til breidde-høgde-forholdet til skriftmerket. SVG-kjeldekoden til skriftmerket vert importert via JS `?raw` og sendt til [Word3d](../../../Word3d/i18n/zh/README.md); `--hero-word` vert ikkje lenger brukt. På smale skjermer trekkjer ein mellomrommet frå den totale breidda og deler på skriftmerke-forholdet pluss éin, for å få den felles høgda for ikon og skriftmerke. Dersom ikonet har like store gjennomsjete marginalar på alle fire sider, angir ein andelen for éin marg med `--hero-inset`. På vide skjermer plasserast ikonet etter høgda på innhaldet til venstre og storleiken vert grensa når det ikkje er nok plass. Ved utskrift og i tvungen fargemodus visast originaltittelen.

`--hero-wide` og `--hero-narrow` styrer kvar for seg den maksimale breidda på teksteområdet på breidskjerm og heile gruppeinnhaldet på smalskjerm. Bruksteksten styrer farga på skriftflata og nedkanten med `--hero-ink` og `--hero-edge`. Mallen gir `--hero-chars` på rotknuten som startverdi for første side, basert på lengda på den gjeldande omsetjinga. Når `heroView` er aktiv, vert reinskriptkomponenten [textFit](../../../textFit/i18n/zh/README.md) samstis montert, og `--hero-size` blir automatisk rekna ut med den breidda som passar best for kvart språk, ved hjelp av avskjerma canvas-måling og dynamisk programmering. Kinesiske breie skriftteikn har minimum 16 pikslar, maksimum 22 pikslar på smalskjerm og 26 pikslar på breidskjerm. Korte setningar justeres med mellomrom mellom teikna.

Når ein skal ha bevegelse saman med ikonet, bruk tittelstrukturen til [Rumleg skriftmerke](../../../Word3d/i18n/zh/README.md). Statisk erstatningsbilete vert sendt inn via JS frå [Stage3d](../../../Stage3d/i18n/zh/README.md) og koplast opp ved behov. [Rumleg introtekst](../../../Text3d/i18n/zh/README.md) strekjer i leserekkjelfølgje og fargelegg samstundes som skriftmerket. Når dynamiske effektar er stengde av, visast den opphavlege teksten.
