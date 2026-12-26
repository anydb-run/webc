# Velg kuttområde på originalbildet

Klikk på miniatyrbildet over for å prøve å kutte originalbilder i fem ulike forholdstall. Når eksemplene byttes, går utvelgsrammen tilbake til midten av bildet. Opplastingsikonet under kan brukes til å velge et lokalt bilde.

Originalbildet fyller kuttområdets bredde proporsjonalt. Hvis bildets høyde overstiger 40 % av visningsvinduets høyde, kan du bla for å se mer. På mobil kan du dra opp og ned utenfor utvelgsrammen. Forhåndsvisnings- og opplastingsknappene ligger alltid under kuttområdet.

Dra utvelgsrammen for å justere posisjonen. Dra et hjørne eller bruk to fingre for å endre størrelse. Klikk utenfor rammen for å flytte utvelgsrammen dit. Forhåndsvisningen nedenfor viser den sirkulære avataren i sanntid. Ved eksport beholdes de firkantede hjørnene.

## Minimumskutstørrelse

Den fjerde parameteren i `ImgCrop(dom, url, onReady?, min_size?)` er den minste kanten til kuttområdet på originalbildet, målt i piksler. Angi et positivt heltall. Standardverdien er beregnet for en 128 px avatar vist på en 2×-skjerm, dvs. en minstekant på 256 piksler. Samme standard brukes på ulike enheter, og den angitte verdien gjelder umiddelbart.

For eksempel krever `ImgCrop(dom, url, undefined, 320)` at utvelgsrammen er minst 320 × 320 piksler. Hvis en av sidene på originalbildet er mindre enn 320 piksler, vises en beskjøt som ber om å velge nytt bilde. For å sikre at det eksporterte 512 × 512-bildet ikke forstørrer originalen, angi `512`.

## Lagre bilde

Lagreknappen plasseres i det ytre skjemaet. Når brukeren klikker lagre, henter kallparten kuttrerultatet via `file()`.

Når originalbildet har fokus, flytter du utvelgsrammen med piltastene. Hold Shift for å justere piksel for piksel. Bruk plus for å forstørre utvelgsrammen og minus for å minske den.

```js
const { stage, canvas, file, unmount } = ImgCrop(dom, url, (ready) => {
  save.disabled = !ready
})

const submit = async () => {
  const image = await file()
  if (image) return upload(image)
}
```

- `url` kan være den aktuelle avataradressen eller en midlertidig adresse for en lokal fil. Bilder over domener krever at bildtjenesten tillater den aktuelle siden å lese dem via CORS. Klikk opplastingsikonet til høyre for forhåndsvisningen for å velge nytt bilde i JPG-, PNG- eller WebP-format.
- `onReady(ready)` er valgfri. Angi `false` når lasting eller bildebytte starter. Under bildekoding vises [Load](https://webc.site/zh/ui/Load). `true` angis først når størrelsen er i orden og forhåndsvisningen er tegnet ferdig.
- `stage` viser originalbildet og utvelgsrammen, og mottar tastaturfokus. `canvas` viser kuttprevien.
- `file()` returnerer asynkront en 512 × 512 PNG-fil. Hvis bildet ikke er klart, returneres `null`. Komponenten håndterer kun kutting. Opplasting håndteres av kallparten.
- `unmount()` fjerner komponenten og frigjør midlertidige adresser som ble opprettet ved interne bildebyttinger. Midlertidige adresser som ble overlevert, frigjøres av kallparten etter at komponenten er fjernet.
