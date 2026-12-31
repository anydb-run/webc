# Fleirspråkleg 3D-tekst

Oversettjinga og glyfen blir samstundes konturert. Først leggast skågande linjer på grunnutkastet, deretter vert dei lågare underleggjene og den høgare aukne øvra rammen hevde, og sidan vert fast farge innsprøyt frå botn og opp. Ved lukkinga svakar grunnutkastet av, dei skågande linjene visast berre innafor strøka i grunnutkastet, og kontrastromet held seg gjennomsiktig. Nettlesaren handterer skrifttype, sammenbinding og linjeskift, og heivinga av fleirradtekst er avgrensa av den faktiske øvrekanten av glyfen.

Det er nok å leggje ein tekstber `.Brief` ved sida av [tredimensjonalt skriftmerket](../../../Word3d/i18n/zh/README.md). Når han brukast aleine, gjev verten utstyret, [skriftmerkeparametrane](../../../wgpu/draft/letter.js) og rammekretsløypa.

```js
const [draw, dispose, hide, connect] = await Text3d(device, brief, pose)
connect(wake)
draw(progress, true)
```

- Før initialisering skriv dei tre gradientfargane for bokstavflata og farga på sideveggene inn i `pose`. Kvar ramm opdaterar du parametane og kallar `draw(progress, force)`, der skriveprogressen går frå 0 til 1. Endringar i storleik, skrifttype og oversetjing vekkar verten til å gjere om setjinga.
- Etter at canvasen er sendt inn, tek han over den opphavlege tekstnoden utan at ein må leggje eit anna tekstlag ovanpå. Kall `hide()` når verten er usynleg eller når ein vil redusere dynamiske effektar, og kall `dispose()` ved unmount. Tomt innhald, fleirnodar og miljø der ein ikkje kan opprette ein canvas følgjer den opphavlege setjinga.
- [Kinesiske strek](../../js/han.js) handterer berre rekkjefølgja for korleis dei dukkar opp. Kvart par med heksadesimaltal syner på kvarandre x- og y-koordinatar, og mellomrom betyr at pennen løftast. Teikn som ikkje er konfigurerte, utviklast i leserekkefølge langs glyfane, medan ligaturar og kombinasjonsteikn held heile linja i setjing.
