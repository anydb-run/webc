# Nebulæ-fly-captcha

Kig på den orange dynamiske legend på det hvide kort. Træk kampflyet nederst, sigt mod en disc med samme mønster og hold nede for at skyde. Ved at ramme samme disc i 300 ms trækkes én del af livsbjælken. Når du slipper, flytter sigtet eller skifter mål, vender den ubrugte del af livsbjælken tilbage. Ved det andet del-træk bytter discen plads med en tilfældigt udvalgt af de fire andre disce. Følg den markerede kant for at sigte mod det oprindelige mønster igen – når fire dele er trukket, er discen ødelagt. Hver runde varer 25 sekunder. Nedtællingsbjælken skifter fra grøn til gul, og de sidste 5 sekunder bliver den rød og blinker let. Rammer du et forkert mål, verificeringen ikke består eller tiden udløber, vises "Verificering mislykkedes" på det hvide kort. Klik på "Klik her for en ny runde" for at hente en ny opgave.

- På berøringsskærm kan du sigte og skyde samtidigt med to fingre. På desktop trækker du kampflyet med musen og holder F nede eller trykker på skydeknap for at skyde.
- Hvis henting af opgave, afkodning af legend eller afventning af indsendelse overstiger 8 sekunder, afbrydes den aktuelle handling. Klik på "Prøv igen" for at hente en ny opgave. Allerede indsendte handlinger genindsendes ikke automatisk.
- Ved tab af fokus ophører sampling og tegning. Når vinduet venter på aktivering, vises en startknap, og spillet genoptages automatisk efter genopretning af fokus. Nedtællingen fortsætter; hvis tiden allerede er udløbet, står du stadig på genforsøgs-siden, når du vender tilbage.
- Den orange pil peger på den 2D SVG-legend. Det 3D partimønster i discen starter fra en tilfældig vinkel og roterer en hel omgang om den lodrette akse, vist i en uendelig cyklus. Spillet renderes via [Captcha3d](../Captcha3d), og ved skift af sprog bevares den aktuelle opgave, sigteposition og fremskridt.

## Integration

```js
const [mount, open] = init(load, submit)
const unmount = mount(dom, onDone)
const passed = await open(signal)
```

- `load(signal)` returnerer `[id, hint, field]`. Opgavenr. er 16 byte, symbolet er en SVG Blob, spildata er en Uint8Array.
- `submit(id, commands, trace, signal)` returnerer `[PASS]` eller `[RETRY]`. Et fejlrespons indeholder ikke en ny opgave. Netværkfejl kastes direkte.
- `commands` ét byte pr. 50 ms. Trajektorie er `[indgangstype, forbrugte ms, stikprøvepunkter]`, hvor hvert punkt indeholder ms siden indsendelse, x/y-koordinater relativt til canvas og brydpunktsmarkering. Kun under denne opgaves aktivitet registreres pointer for hele siden, op til 63 punkter. Punktsøjlen er tom, hvis ingen bevægelsesbegivenheder modtages.
- Opkald til `unmount()` rydder lyttere, animationer, legend-URL'er og ufærdige anmodninger. Når dialogen lukkes, returneres false, og ved godkendelse returneres true.

Den lokale demo kalder Wasm i en Worker og er velegnet til at udforske interaktioner. Brug [Captcha.api](../Captcha.api), når server-side verificering er nødvendig.
