# Velg beskjæringsområdet på originalbiletet

Klikk på miniatyrbiletet øvst. Du kan prøve å beskjære originalbiletet med fem ulike sideforhold. Når du byttar føredøme, flyttast valramma tilbake til midten av biletet. Med opplastingsikonet nedst kan du velje eit lokalt bilete.

Originalbiletet fyller breidda på beskjæringsområdet i høve til sideforholdet. Dersom bilethøgda overstig 40 % av høgda på synsfeltet, kan du rulle for å sjå meir. På mobil kan du sveipe opp eller ned utanfor valramma. Førehandsvisings- og opplastingsknappane ligg alltid under beskjæringsområdet.

Drag valramma for å justere posisjonen, eller dra i eit hjørne og juster storleiken med to fingrar. Klikk utanfor ramma for å flytte henne til det aktuelle staden. Nedst førehandsvisast ein sirkulær profilbilete i sanntid. Ved eksport vert alle fire hjørna av kvadratet tekne vare på.

## Minste beskjæringsstorleik

Den fjerde parameteren i `ImgCrop(dom, url, onReady?, min_size?)` er den minste kantsida til beskjæringsramma på originalbiletet, oppgjeven i pikslar som eit positivt heiltal. Standardverdien er rekna ut frå ein profilbilete på 128 px vist på ein skjerm med dobbel oppløysing, og den minste kantsida vert då 256 pikslar. Same standard vert brukt på ulike einingar, og verdien du oppgjev, vert brukt direkte.

Til dømes krev `ImgCrop(dom, url, undefined, 320)` at valramma er minst 320 × 320 pikslar. Dersom ei side av originalbiletet er kortare enn 320 pikslar, viser grensesnittet ei melding om at du må velje eit anna bilete. Dersom du vil sikre at det eksporterte biletet på 512 × 512 ikkje forstørrar originalbiletet, oppgjev du `512`.

## Lagre biletet

Lagringsknappen ligg i det ytre skjemaet. Når brukaren klikkar på Lagre, hentar kallaren ut beskjæringsresultatet med `file()`.

Når originalbiletet har fokus, kan du flytte valramma med piltastane. Hald nede Shift for å justere piksel for piksel. Bruk plustasten til å gjere valramma større og minustasten til å gjere henne mindre.

```js
const { stage, canvas, file, unmount } = ImgCrop(dom, url, (ready) => {
  save.disabled = !ready
})

const submit = async () => {
  const image = await file()
  if (image) return upload(image)
}
```

- `url` kan vere adressa til den noverande profilbiletet eller ein mellombels adresse til ein lokal fil. Bilete frå eit anna domene krev at biletenetenest tillèt den noverande sida å lese dei via CORS. Klikk på opplastingsikonet høgre for førehandsvisinga for å velje eit nytt JPG-, PNG- eller WebP-bilete.
- `onReady(ready)` er valfri. Send inn `false` når innlastinga eller byte av bilete startar. Medan biletet vert dekoda, vert [Load](https://webc.site/zh/ui/Load) vist. `true` vert først sendt inn når storleiken er godkjend og førehandsvisinga er ferdig teikna.
- `stage` viser originalbiletet og valramma og tek imot tastaturfokus. `canvas` viser førehandsvisinga av den beskjærte delen.
- `file()` returnerer asynkront ein PNG-fil på 512 × 512. Dersom biletet enno ikkje er klart, vert `null` returnert. Komponentet står berre for beskjeringa; opplastinga handterer kallaren.
- `unmount()` fjernar komponenten og frigjer dei mellombelse adressene som er oppretta ved byte av bilete. Kallaren må sjølv frigje dei mellombelse adressene som vart sende inn, etter at komponenten er fjerna.
