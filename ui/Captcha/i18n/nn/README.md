# Nebula-flyge-CAPTCHA

Sjå den oransje dynamiske nykklaren på det kvite kortet, dra kampflyet nedanfor og sikte på flugskeia med same mønster, hald inne for å fyre. Treffer du same flugskeie i heile 300 millisekund, blir eitt felt trekt. Sløppar du, flyttar siktemålet bort eller byter mål, hoppar den uferdige delen av helsestaven tilbake. Ved andre trekking av helse, vel flugskeia tilfeldig éin av dei fire andre flugskeiane til å bytte plass med. Følg den lyse kanten for å sikte på det opphavlege mønstret att; når fire felt er trekte, er flugskeia sprengd. Kvar runde tek 25 sekund. Nedteltstaven går frå grønn til gul, og dei siste 5 sekunda blir raud med lett blinking. Spreng du feil mål, valideringa ikkje gjekk gjennom, eller tida gjekk ut, viser det kvite kortet «Validering ikkje godkjent». Klikk på «Klikk her for ny runde» for å hente ny oppgåve.

- På touch-skjerm kan du bruke to fingre samstundes til å sikte og fyre. På skrivebordet dra kampflyet med musepeikaren, og hald F eller fyreknappp inne for å skyte.
- Dersom henting av oppgåve, deknoding av nykklar eller ventetid ved innsending overstig 8 sekund, blir den gjeldande handlinga avbrotten. Klikk på «Prøv igjen» for å hente ny oppgåve. Innsendte handlingar blir ikkje automatisk sende på ny.
- Når det mistar fokus, stoppar sampling og teikning. Når det ventar på at vindauget skal verta aktivert, vis ein startknapp. Når fokus er gjenoppteken, kjem det automatisk i gang att. Nedteldinga held fram; er tida allereie gått, landar du framleis på omprøvingssida når du kjem tilbake.
- Den oransje pilen peikar på den todimensjonale SVG-nykklaren. Det tredimensjonale partikkelmønsteret inne i flugskeia startar frå ein tilfellevis vinkel og roterer eitt heilt snu rundt den vertikale aksen, vist i syklus. Spel vert rendera via [Captcha3d](../Captcha3d). Ved språkbyte vert gjeldande oppgåve, sikteposisjon og framgang bevarte.

## Tilkopling

```js
const [mount, open] = init(load, submit)
const unmount = mount(dom, onDone)
const passed = await open(signal)
```

- `load(signal)` returnerer `[id, hint, field]`. Spørsmalsnummeret er 16 byte, symbolet er ein SVG-Blob, og spelledata er Uint8Array.
- `submit(id, commands, trace, signal)` returnerar `[PASS]` eller `[RETRY]`. Feilsvaret følgjer ikkje med ny oppgåve. Nettverksdelauk kastast direkte.
- `commands`: éin byte per 50 millisekund. Sporet er `[inngangstype, varigheit i ms, provpunkt]`. Kvar provpunkt inneheld millisekunda sidan innsendinga, horisontal og vertikal koordinat relativt til lerretet, og ein brotmerknad. Berre peikaraktivitet på heile sida blir logga under det gjeldande spørsmålet, med høgst 63 provpunkt. Når ingen flyttingstilfelle er mottake, er provpunktlista tom.
- Kall `unmount()` for å rydde opp i lyttarar, animasjonar, symboladressa og uferdige forespurnader. Når ein lukkar dialogvindauget, returner det false; ved å passere, returner det true.

Demoen lokalt kallar Wasm i ein Worker, og er egna for å prøve ut handteringa. For verifisering på tenaren, bruk [Captcha.api](../Captcha.api).
