# Flersproget 3D-tekst

Oversættelsen og glifkonturerne strokeres synkront. Først lægges diagonale linjer på grundlaget, derefter løftes den lavere underplade og den højere overliggende hule ramme, hvorefter massiv farve injiceres fra nederst til øverst. Ved sammenlægning trækkes grundlaget fra, diagonale linjer forekommer kun i grundlagets streger, og kontraerne forbliver transparente. Browseren håndterer skrifttype, ligaturer og linjeskift, og flersidet tekst begrænses i løftehøjde ud fra glifternes faktiske øverste kant.

Det er nok at placere en `.Brief` med kun tekst ved siden af [3D-wordmark](../../../Word3d/i18n/zh/README.md). Når den anvendes alene, leveres enheden, [wordmark-parametrene](../../../wgpu/draft/letter.js) og rammesløjfen af værten.

```js
const [draw, dispose, hide, connect] = await Text3d(device, brief, pose)
connect(wake)
draw(progress, true)
```

- Før initialisering indtastes de tre gradientfarver for fronten og sidevæggen i `pose`. Parametrene opdateres hver ramme, og `draw(progress, force)` kaldes; skriveprogressen spænder fra 0 til 1. Ændringer i størrelse, skrifttype og oversættelse får værten til at genoprette typografien.
- Efter canvas-aflevering overtages den oprindelige tekstknude; der behøves ikke at lægge et ekstra tekstlag hen. Kal `hide()`, når værten er usynlig eller reducerer dynamiske effekter, og kal `dispose()` ved afmontering. Tom tekst, indhold med flere knuder og miljøer, hvor et canvas ikke kan oprettes, bruger den originale typografi.
- [Kinesiske streger](../../js/han.js) kontrollerer kun afsløringens rækkefølge. Hvert par hexadecimale tal angiver henholdsvis vandret og lodret koordinat; mellemrum angiver løftet af pennen. Ukonfigurerede tegn udfoldes langs glyphen i læserækkefølge, og ligaturer samt sammensatte tegn bevares i hel-linje-typografi.
