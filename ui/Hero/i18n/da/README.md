# Adaptivt hero-layout til forsiden

På store skærme placeres titel, kort beskrivelse og aktionsknapper i venstre side, mens logoet placeres til højre. På små skærme placeres logo og titel side om side og centreret, mens beskrivelse og knapper hver optager en linje. Ved skift af layout bevares eksisterende noder og animationsfremskridt.

## Eksempel på integration

```html
<section class="Hero">
  <div class="HeroRow">
    <img class="HeroMark" src="/logo.svg" alt="">
    <div class="H1 Start">
      <h1>WebC</h1>
      <div class="Brief">Et nyt udviklingsparadigme skabt til kunstig intelligens</div>
      <div class="BtnActions">
        <a class="Btn LgBtn Multiline Main" href="/zh/ui">Alle komponenter</a>
        <a class="Btn LgBtn Multiline" href="/zh/doc/dev">Dokumentation</a>
      </div>
    </div>
  </div>
</section>
```

## Brugsprincipper

- Komponenten leverer kun stilarter, og det er ikke nødvendigt at kalde monteringsfunktioner. Logoet kan være et billede eller en container med et canvas. Interaktion og oprydning er op til brugeren.
- Kort beskrivelse og aktionsområde kan begge udelades. Ved smalt skærmformat har to knapper ens bredde, mens en enkelt knap udfylder aktionsområdet. Lang tekst kan brydes over linjer.
- Angiv `--hero-title` og `--hero-title-sm` på rod-noden for at justere titelfontstørrelse ved bredt og smalt skærmformat. Hovedknappen bruger `--bg-main`.

## Brug af brandordmærke

Tilføj `Branded` til rodnoden. Brug `<h1><span>brandnavn</span></h1>` til at bevare titlens tekst, og sæt `--hero-aspect` til logoets aspektforhold. Logoens SVG-kildekode importeres via JS `?raw` og overføres til [3D-logo](../../../Word3d/i18n/zh/README.md); `--hero-word` bruges ikke længere. På smalle skærme trækkes afstanden fra den samlede bredde, og resultatet divideres med logoets aspektforhold plus ét for at beregne den fælles højde for ikon og logo. Hvis ikonet har ens gennemsigtig margen på alle fire sider, angives andelen pr. side med `--hero-inset`. På brede skærme placeres ikonet efter venstreskolonnens indholdshøjde, og størrelsen begræses ved manglende plads. Udskrift og tvungen farvevisning viser den oprindelige titel.

`--hero-wide` og `--hero-narrow` styrer henholdsvis den maksimale bredde for tekstområdet på kinesisk breddeskærm og hele indholdsguppen på smalskærm. Indledningen bruger `--hero-ink` og `--hero-edge` til at styre farverne på tekstfladen og bundkanten. Skabelonen forer `--hero-chars` som startværdi for første skærm i rodnoden baseret på den aktuelle oversættelseslængde; når `heroView` aktiveres, monteres der samtidig en ren script-komponent [textFit](../../../textFit/i18n/zh/README.md), der via offscreen-canvas-måling og dynamisk programmering automatisk beregner den mest breddeoptimale `--hero-size` for hvert sprog. Kinesiske fuldbrede tegn har minimum 16 pixels, maksimum på smalskærm er 22 pixels og på breddeskærm 26 pixels; korte sætninger justeres med tegnmellemrum.

Når ikonet skal bevæge sig, bruges [3D-logo](../../../Word3d/i18n/zh/README.md)s titelstruktur. Det statiske reservebillede overføres via JS af [Stage3d](../../../Stage3d/i18n/zh/README.md) og tilkoples ved behov. [3D-tekst](../../../Text3d/i18n/zh/README.md) tegner stregene i læserekkefølge og synkroniseres farvemæssigt med logoet. Ved deaktiverede dynamiske effekter vises den oprindelige tekst.
