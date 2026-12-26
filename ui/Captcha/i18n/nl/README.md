# Nebulavlugtcaptcha

Kijk naar de oranje geanimeerde legende op de witte kaart, sleep het vliegtuig hieronder om te mikken op een schotel met hetzelfde patroon en houd ingedrukt om te schieten. Een schotel die 300 milliseconden onafgebroken geraakt blijft, verliest één blok van de gezondheidsbalk. Loslaten, verplaatsen of van doel wisselen zorgt dat het onvolledig verbruikte deel van de balk terugkaatst. Bij de tweede blokschade wisselt de schotel willekeurig van positie met één van de vier andere schotels. Volg de verlichte rand om opnieuw te mikken op het oorspronkelijke patroon; als vier blokken vol zijn, is de schotel vernietigd. Elke ronde duurt 25 seconden. De afteller gaat van groen naar geel en in de laatste 5 seconden naar rood met een subtiele knipper. Bij een verkeerd doel, een mislukte verificatie of een time-out toont de witte kaart "Verificatie mislukt". Pas door op "Klik hier voor een nieuwe ronde" te klikken wordt er een nieuwe vraag opgehaald.

- Op een touchscreen kan met twee vingers tegelijk gemikt en geschoten worden. Op desktop: sleep het vliegtuig met de muis en houd F of de knop voor schieten ingedrukt.
- Wanneer het ophalen van een vraag, het decoderen van de legende of het indienen langer dan 8 seconden duurt, wordt de huidige operatie afgebroken. Pas door op herproberen te klikken wordt er een nieuwe vraag opgehaald. Reeds ingediende operaties worden niet automatisch opnieuw verzonden.
- Bij verlies van de focus stoppen de sampling en de tekenroutine. Zolang het venster niet actief is, wordt een startknop getoond; na het opnieuw focussen gaat alles automatisch verder. De afteller loopt door. Is de tijd al verstreken, dan blijft de gebruiker na terugkeer op de pagina op de herprobeerpagina.
- De oranje pijl wijst naar de tweedimensionale SVG-legende. Het driedimensionale deeltjespatroon in de schotel begint vanuit een willekeurige hoek en draait een volledige ronde om de verticale as, in een lus getoond. Het spel wordt gerenderd via [Captcha3d](../Captcha3d); bij een wijziging van de taal blijven de huidige vraag, de richtpositie en de voortgang behouden.

## Integratie

```js
const [mount, open] = init(load, submit)
const unmount = mount(dom, onDone)
const passed = await open(signal)
```

- `load(signal)` keert `[id, hint, field]` terug. De opgave-ID is 16 bytes, de legende een SVG Blob en de speldata een Uint8Array.
- `submit(id, commands, trace, signal)` retourneert `[PASS]` of `[RETRY]`. Een mislukte respons bevat geen nieuwe vraag. Netwerkuitzonderingen worden direct doorgegeven.
- `commands` bevat één byte per 50 milliseconden. Het traject wordt weergegeven als `[invoertype, duur in ms, steunpunten]`; elk punt bevat het aantal milliseconden sinds het indienen, de x- en y-coördinaten ten opzichte van het canvas en een onderbrekingsmarkering. Alleen tijdens de actieve periode van deze opgave wordt de aanwijzer over de hele pagina geregistreerd, met maximaal 63 punten. Als er geen beweeggebeurtenissen zijn ontvangen, is de puntencolom leeg.
- Roep `unmount()` aan om luisters, animaties, de legende-URL en onvoltooide aanvragen op te ruimen. Bij het sluiten van het venster wordt `false` teruggegeven; bij slagen `true`.

De lokale demo roept Wasm aan in een Worker, geschikt om de bediening te ervaren. Voor server-side verificatie gebruik je [Captcha.api](../Captcha.api).
