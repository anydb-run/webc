# Lette behaldar for virtuelt overlagda rullingstav

Gøym dei innbygde rullingstavane og teikn flytande, trekkjande spakar langs begge akser.

## Viktige punkt ved tilkopling

Gje først vertselementet ei rullbar høgd eller breidd, og fest deretter underinnhaldet til den returnerte `inner`. Etter asynkron setjing eller sletting av innhald, eller når det går frå skjult til synleg, kallar du `sync()` for å oppdatere rullefeltet. Ved avmontering ryddar du først underinnhaldet og kallar deretter `unmount()`.

## Bruksempel

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametrar og returverdiar

- `dom`：vertnoder med fast høgd eller breidd
- `axis`：Rulleretning, `'v'` (vertikalt) eller `'h'` (horisontalt)
- `cls` er eit tilleggs stilklassenamn. For loddrette lister med ufast høgd, som nedtrekksmenyar, kan du bruke `Scroll(container, 'v', 'Fit')` og setje `max-height` på rotknuten `.Scroll.V.Fit` til rullekomponenten. Når innhaldet er lite, krympar høgdene seg etter innhaldet; når grensa blir overskriden, blir det automatisk gjort plass til rullefeltet.
- Returnerer `[inner, sync, unmount]`: innhaldskontainar, funksjon for å rekalkulere storleik og funksjon for å destruere
- Når du treng å lytte til rulling, posisjonering eller tilbakestilling, bruker du den namngjevne eksportfunksjonen `scrollView(inner)` for å få tak i den faktiske rulleknuten.
