# Vælg beskæringområdet på originalbilledet

Klik på miniaturebilledet øverst for at prøve beskæring med fem forskellige billedforhold. Når du skifter eksempel, flyttes markeringen tilbage til midten af billedet. Ved hjælp af upload-ikonet nederst kan du vælge et lokalt billede.

Originalbilledet fylder beskæringområdet proportionalt i bredden. Hvis billedets højde overstiger 40 % af visningsområdets højde, kan du rulle for at se resten. På mobil kan du swipe op og ned uden for markeringen. Knapperne til forhåndsvisning og upload vises altid under beskæringområdet.

Træk markeringen for at justere positionen, eller træk i et hjørne, eller brug to fingre til at justere størrelsen. Klik uden for markeringen for at flytte den til det valgte sted. Nederst vises en cirkulær profilbillede-forhåndsvisning i realtid. Ved eksport bevares alle fire hjørner af det kvadratiske område.

## Mindste beskæringsstørrelse

Den fjerde parameter i `ImgCrop(dom, url, onReady?, min_size?)` angiver den mindste sidelængde for beskæringsrammen på originalbilledet i pixel. Angiv et positivt heltal. Standardværdien beregnes ud fra et profilbillede på 128 px vist på en skærm med 2x opløsning, hvilket giver en mindste sidelængde på 256 pixel. Samme standard anvendes på alle enheder, og den angivne værdi gælder direkte.

Eksempelvis kræver `ImgCrop(dom, url, undefined, 320)`, at markeringen er mindst 320 × 320 pixel. Hvis nogen af originalbilledets sider er kortere end 320 pixel, viser brugergrænsefladen en besked om at vælge et andet billede. Hvis det eksporterede billede på 512 × 512 ikke må forstørre originalbilledet, skal du angive `512`.

## Gem billede

Gem-knappen befinder sig i det ydre formularfelt. Når brugeren klikker på Gem, henter den kaldende kode beskæringsresultatet via `file()`.

Når originalbilledet er fokuseret, kan du flytte markeringen med piletasterne. Hold Shift nede for at justere den pixel for pixel. Brug plus-tasten til at forstørre markeringen og minus-tasten til at forminske den.

```js
const { stage, canvas, file, unmount } = ImgCrop(dom, url, (ready) => {
  save.disabled = !ready
})

const submit = async () => {
  const image = await file()
  if (image) return upload(image)
}
```

- `url` kan enten være den aktuelle profilbilledeadresse eller en midlertidig adresse til en lokal fil. Billeder fra et andet domæne kræver, at billedtjenesten tillader den aktuelle side at læse dem via CORS. Klik på upload-ikonet til højre for forhåndsvisningen for at vælge et nyt JPG-, PNG- eller WebP-billede.
- `onReady(ready)` er valgfri. Angiv `false`, når indlæsningen eller billedskiftet begynder. Mens billedet afkodes, vises [Load](https://webc.site/zh/ui/Load). `true` angives først, når størrelsen opfylder kravene, og forhåndsvisningen er færdigtegnet.
- `stage` viser originalbilledet og markeringen og modtager tastaturfokus. `canvas` viser beskæringens forhåndsvisning.
- `file()` returnerer asynkront en PNG-fil på 512 × 512. Hvis billedet endnu ikke er klar, returneres `null`. Komponentens eneste ansvar er beskæringen; den kaldende kode håndterer uploadet.
- `unmount()` fjerner komponenten og frigiver de midlertidige adresser, der er oprettet ved billedskift. Den kaldende kode skal selv frigive de medsendte midlertidige adresser efter afinstallering.
