# Letvægtsbeholder til virtuel overlay-rullebjælke

Skjul den indbyggede rullebjælke og tegn flydende, trækkelige skydere langs både den vandrette og den lodrette akse.

## Nøglepunkter ved integrering

Reserver først en rullbar højde eller bredde for værtselementet, og knyt derefter underindholdet til den returnerede `inner`. Anrop `sync()` for at opdatere rullebjælken, når indhold asynkront indsættes eller slettes, eller når elementet skifter fra skjult til synligt. Ved afinstallation ryddes underindholdet først, hvorefter `unmount()` anropes.

## Brugseksempel

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametre og returværdier

- Værtknude med fast højde eller bredde
- `axis`: Rulle retning, `'v'` (lodret) eller `'h'` (vandret)
- `cls` er et ekstra stilklassenavn. Lodrette lister med variabel højde, så som rullemenuer, kan bruges med `Scroll(container, 'v', 'Fit')`, hvor `max-height` sættes på rullekomponentens rodnod `.Scroll.V.Fit`. Når indholdet er begrænset, tilpasses højden efter indholdet; overskrides grænsen, reserveres der automatisk plads til rullebjælken.
- Returnerer `[inner, sync, unmount]`：indholdskontainer, funktion til genberegning af størrelse og destruktionsfunktion
- Når der skal lyttes til rullehændelser, positionering eller nulstilling, kan den faktisk rullebare node hentes ved den navngivne eksport `scrollView(inner)`.
