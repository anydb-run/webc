# Nebula-flyt CAPTCHA

Se den oransje dynamiske illustrasjonen på kortet med hvit bakgrunn. Dra jagerflyet nedenfor for å sikte mot flyesken med samme mønster, og hold inne for å skyte. Treffer du samme flyeske kontinuerlig i 300 ms, trekkes én boks. Når du slipper, flytter eller bytter mål, spranger den ikke fullt trekke delen av helsestangen tilbake. Ved det andre treffet bytter flyesken tilfeldigvis plass med en av de fire andre flyeskene. Følg den opplyste kanten og sikt på nytt mot det opprinnelige mønsteret; når alle fire boksene er trukket, er flyesken knust. Hver runde varer i 25 sekunder. Nedtellingstimen går fra grønn til gul, og de siste 5 sekundene blir den rød og blinker svakt. Treffer du feil mål, verifiseringen mislykkes eller tiden går ut, vises "Verifisering mislyktes" på kortet med hvit bakgrunn. Først når du klikker på "Klikk her for å spille en runde til", hentes et nytt oppdrag.

- På berøringsskjerm kan du bruke to fingre til å sikte og skyte samtidig. På skrivebordet drar du jagerflyet med musen og holder inne F eller skyteknappen for å skyte.
- Hvis det tar mer enn 8 sekunder å hente oppdraget, dekode illustrasjonen eller avvente innsending, avbrytes den pågående handlingen. Først når du klikker «Prøv igjen», hentes et nytt oppdrag. Allerede sendte handlinger sendes ikke automatisk på nytt.
- Når vinduet mister fokus, stanses sampling og tegning. Mens du venter på at vinduet aktiveres, vises en startknapp. Når fokuset gjenopptas, fortsetter spillet automatisk. Nedtellingen fortsetter; hvis tiden allerede er gått, vises forsiden for å prøve igjen når du vender tilbake til siden.
- Den oransje pilen peker mot en todimensjonal SVG-illustrasjon. Det tredimensjonale partikkelmønsteret inne i flyesken roterer en hel runde rundt den vertikale aksen fra en tilfeldig vinkel, i en gjentagende sløyfe. Spillet renderes med [Captcha3d](../Captcha3d); når språket skiftes, beholdes det gjeldende oppdraget, siktet og fremdriften.

## Integrasjon

```js
const [mount, open] = init(load, submit)
const unmount = mount(dom, onDone)
const passed = await open(signal)
```

- `load(signal)` returnerer `[id, hint, field]`. Oppgave-IDen er 16 byte, illustrasjonen er en SVG-blob, og spilldataene er en Uint8Array.
- `submit(id, commands, trace, signal)` returnerer `[PASS]` eller `[RETRY]`. Feilresponsen inneholder ikke et nytt oppdrag. Ved nettverksfeil kastes et unntak direkte.
- `commands` er én byte per 50 millisekund. Sporet har formen `[inngangstype, tidsbruk i ms, samplepunkter]`, der hvert punkt inneholder millisekunder siden innsending, X/Y-koordinater relativt til lerretet og et brytelsesmerke. Sidepegere registreres kun under den aktuelle oppgavens aktive periode, maks 63 punkter beholdes. Ved mangel på bevegeleghendelser er punktlisten tom.
- Kalling av `unmount()` rydder lyttere, animasjoner, illustrasjons-URL-er og ubrukte forespørsler. Lukking av dialogboksen returnerer false; ved bestått CAPTCHA returneres true.

Den lokale demoen kaller Wasm i en Worker og er egnet for å prøve ut interaksjonen. For serverbasert verifisering brukes [Captcha.api](../Captcha.api).
