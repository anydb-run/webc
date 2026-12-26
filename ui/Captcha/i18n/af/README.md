# Nebula-vlugverifikasie

Kyk na die oranje dinamiese legende op die wit-kaart, sleep die vegvaard hieronder om te teiken op die vliegskoot met dieselfde patroon, hou vas om te vuur. Tref dieselfde vliegskoot voortdurend vir 300 millisekondes om een segment af te trek. Wanneer u vrylaat, verwyder of van teiken wissel, spring die onvoltooide deel van die lewensbalk terug. By die tweede lewensaftrek ruil die vliegskoot ewekansig van posisie met een van die vier ander vliegskote. Volg die ligte rand om na die oorspronklike patroon te her-teiken; trek al vier segmente af om dit te vernietig. Elke rondte is 25 sekondes. Die aftelbalk gaan van groen na geel, en die laaste 5 sekondes draai dit rooi en flits lig. As 'n verkeerde teiken vernietig word, verifikasie misluk of die tyd verby is, vertoon die wit-kaart “Verifikasie misluk”. Klik “Klik hier vir 'n nuwe rondte” om 'n nuwe vraag te kry.

- Op 'n skerm met aanraking kan twee vingers gelyktydig teiken en vuur. Op desktop sleep die vegvaard met die muis, hou F of die vuurknop vas om te skiet.
- Wag meer as 8 sekondes vir vraag-ophaling, legende-dekodering of insoed-wag, en die huidige operasie word gestaak. Klik op herprobeer om 'n nuwe vraag te kry. Ingestuurde operasies word nie outomaties herstuur nie.
- By verlies van fokus stop steekproefneming en tekening. Wanneer wag vir venster-aktivering, vertoon 'n beginknop; na herfokus gaan dit outomaties aan. Die aftelling gaan voort; as dit reeds oortyds is, bly die bladsy op die herprobeer-bladsy wanneer u terugkeer.
- Die oranje pyl wys na 'n twee-dimensionele SVG-legende. Die driedimensionele deeltjiepatroon binne die vliegskoot begin van 'n ewekansige hoek en roteer 'n volledige draai om die vertikale as, in 'n lus. Die spel word met [Captcha3d](../Captcha3d) gerender; by taalwissel word die huidige vraag, teikenposisie en vordering behou.

## Aansluiting

```js
const [mount, open] = init(load, submit)
const unmount = mount(dom, onDone)
const passed = await open(signal)
```

- `load(signal)` gee `[id, hint, field]` terug. Die vraagnommer is 16 byte, die legende is 'n SVG-Blob, en die speldata is 'n Uint8Array.
- `submit(id, commands, trace, signal)` keer `[PASS]` of `[RETRY]` terug. 'n Mislukte reaksie sluit geen nuwe vraag in nie. Netwerk-uitsonderings word direk gewerp.
- `commands` is een byte per 50 ms. Die spoor is `[invoertipe, duur (ms), steekproefpunte]`; elke punt bevat die millisekondes sedert invoer, x/y-koördinate relatief aan die vasvlak en 'n breukpuntmerker. Slegs die volledige bladsy-wysers word gedurende hierdie vraag se aktiewe tydperk opgeteken, met ten hoogste 63 punte. As geen beweeggebeurenes ontvang word, is die lys van punte leeg.
- Roep `unmount()` aan om luisteraars, animasies, die legende-URL en onvoltooide versekings skoon te maak. 'n Geslote modaal gee `false` terug; by sukses word `true` teruggegee.

Die plaaslike demonstrasie roep Wasm binne 'n Worker aan en is geskik om die bediening te probeer. Gebruik [Captcha.api](../Captcha.api) wanneer bedienerkantse verifikasie nodig is.
