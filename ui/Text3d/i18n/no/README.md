# Multispråklig 3D-tekst

Oversettelsen og ordmerket kontureres synkront. Først legges diagonale streker på grunnutkastet, deretter løftes de lavere underleggene og det høyere hule rammeverket over, og til slutt injiseres fast farge fra nedenfra. Ved sammenslåing falmer grunnutkastet, diagonale streker vises kun i grunnutkastets stregers indre, og konterene forblir gjennomsiktige. Nettleseren håndterer skrifttyper, ligaturer og linjeombryting; flerrekkst tekst begrenser løftehøyden etter glifvenes faktiske øvre kant.

Plasser bare en `.Brief` som kun inneholder tekst ved siden av [3D-logoen](../../../Word3d/i18n/zh/README.md). Når den brukes alene, leverer verten enheten, [logoparametrene](../../../wgpu/draft/letter.js) og rammesløypen.

```js
const [draw, dispose, hide, connect] = await Text3d(device, brief, pose)
connect(wake)
draw(progress, true)
```

- Skriv de tre overflategradientfargene og veggfargen i `pose` før initialisering. Oppdater parametrene hver ramm og kaller `draw(progress, force)`; skrivefremskrittet ligger mellom 0 og 1. Endringer i størrelse, skrifttype og oversettelse vekker verten til å legge ut på nytt.
- Etter innsending overtar lerretet den opprinnelige tekstenoden, så det kreves ikke et sekundært tekstlag. Kall `hide()` når verten er usynlig eller dynamiske effekter skal reduseres, og `dispose()` ved avlasting. Tom tekst, innhold med flere noder og miljøer der et lerret ikke kan opprettes, beholder den opprinnelige typografien.
- [Kinesiske strek](../../js/han.js) styrer kun fremvisningsrekkefølgen. Hvert par av hexadecimaltall angir henholdsvis x- og y-koordinat, og mellomrom betyr at pennen løftes. Ukonfigurerte tegn utfoldes i lese-rekkefølge langs glifform, mens ligaturer og sammensatte symboler beholder linjeverv.
