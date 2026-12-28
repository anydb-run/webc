# Responsivt layout for forsiden – første visning

Vid bred skjerm plasseres tittel, kort beskrivelse og aksjonsknapper til venstre, og logoen til høyre. Vid smalskjerm plasseres logo og tittel side ved side, sentrert, mens beskrivelse og knapper hver opptar en egen linje. Ved bytte av layout beholdes de eksisterende nodene og animasjonens fremskritt.

## Integrasjonseksempel

```html
<section class="Hero">
  <div class="HeroRow">
    <img class="HeroMark" src="/logo.svg" alt="">
    <div class="H1 Start">
      <h1>WebC</h1>
      <div class="Brief">Et nytt utviklingsparadigme bygget for kunstig intelligens</div>
      <div class="BtnActions">
        <a class="Btn LgBtn Multiline Main" href="/zh/ui">Alle komponenter</a>
        <a class="Btn LgBtn Multiline" href="/zh/doc/dev">Dokumentasjon</a>
      </div>
    </div>
  </div>
</section>
```

## Nøkkelpunkter for bruk

- Komponenten leverer bare stiler; det er ikke nødvendig å kalle noen monteringfunksjon. Logoen kan være et bilde eller en beholder med canvas. Interaksjon og opprydding er brukerens ansvar.
- Både beskrivelsesfeltet og operasjonsområdet kan utelates. Vid smalskjerm har to knapper like bredde, og én knapp fyller hele operasjonsområdet. Lang tekst kan brytes til flere linjer.
- Sett `--hero-title` og `--hero-title-sm` på rot-noden for å justere tittelens fontstørrelse for henholdsvis bred og smal skjerm. Hovedknappen bruker `--bg-main`.

## Bruk av merkeordmerke

Legg til `Branded` på rot-noden, bruk `<h1><span>Merkenavn</span></h1>` for å beholde tittelteksten, og sett `--hero-aspect` til ordmerkets bredde-høyde-forhold. Ordmerkets SVG-kildekode importeres via JS `?raw` og overleveres til [Word3d](../../../Word3d/i18n/zh/README.md). `--hero-word` brukes ikke lenger. På smale skjermer trekkes avstanden fra totalbredden og divideres med ordmerkets bredde-høyde-forhold pluss én, for å finne den felles høyden til ikon og ordmerke. Dersom ikonet har like store transparente marger på alle fire sider, angis marginalandel per side med `--hero-inset`. På brede skjermer plasseres ikonet etter høyden på venstre innhold og begrenses i størrelse ved mangel på plass. Ved utskrift og tvunget fargevisning vises originaltittelen.

`--hero-wide` og `--hero-narrow` styrer henholdsvis maksimal bredde for tekstområdet på bred skerm og hele innholdsgruppen på smal skerm. Introduksjonen bruker `--hero-ink` og `--hero-edge` til å styre tekstfarge og nedre kantfarge. Malen leverer `--hero-chars` som startverdi for førstevisning basert på den gjeldende oversettelseslengden i roten; når `heroView` aktiveres, monteres den rene skriptkomponenten [textFit](../../../textFit/i18n/zh/README.md) samtidig, som ved måling på et offscreen-canvas og dynamisk programmering automatisk beregner den mest breddepassende `--hero-size` for hver språkvariant. Kinesiske fullbrede tegn har et minimum på 16 piksler, maksimum på smale skjermer er 22 piksler, maksimum på brede skjermer er 26 piksler, og korte setninger justeres ved hjelp av mellomrom mellom tegnene.

Når innholdet skal bevege seg sammen med ikonet, bruk tittelstrukturen fra [3D-ordmerke](../../../Word3d/i18n/zh/README.md). Statisk reserveringsbilde leveres av [Stage3d](../../../Stage3d/i18n/zh/README.md) via JS og tilsluttes etter behov. [3D-introduksjonstekst](../../../Text3d/i18n/zh/README.md) kontureres i leserækkefølge og fylling synkroniseres med ordmerket. Når dynamiske effekter er deaktivert, vises den opprinnelige oversettelsen.
