# Selecteer het bijsnijdgebied op de originele afbeelding

Klik bovenaan op een miniatuur om de originele afbeelding met vijf verschillende beeldverhoudingen te bijsnijden. Bij het wisselen van een voorbeeld keert het selectiekader terug naar het midden van de afbeelding. Met het uploadicoon hieronder kunt u een lokale afbeelding selecteren.

De originele afbeelding vult de breedte van het bijsnijdgebied proportioneel. Als de afbeeldingshoogte meer dan 40% van de viewporthoogte bedraagt, kunt u scrollen om te bekijken. Op een mobiel apparaat kunt u buiten het selectiekader omhoog of omlaag vegen. De voorbeeld- en uploadknoppen bevinden zich altijd onder het bijsnijdgebied.

Sleep het selectiekader om de positie aan te passen. Sleep een willekeurige hoek of gebruik een tweevingergebaar om de grootte aan te passen. Klik buiten het kader om het selectiekader naar die locatie te verplaatsen. Hieronder wordt in realtime een rond profiel-voorbeeld weergegeven. Bij het exporteren blijven de vier hoeken van het vierkant behouden.

## Minimale bijsnijdgrootte

De vierde parameter van `ImgCrop(dom, url, onReady?, min_size?)` is de minimale zijdelengte van het bijsnijkader op de originele afbeelding, uitgedrukt in pixels. Geef een positief geheel getal op. Standaard wordt berekend op basis van een 128 px profielafbeelding op een 2x-scherm, met een minimale zijdelengte van 256 pixels. Op verschillende apparaten wordt dezelfde standaard toegepast; de opgegeven waarde wordt direct gebruikt.

Bijvoorbeeld `ImgCrop(dom, url, undefined, 320)` vereist dat het selectiekader minstens 320 × 320 pixels is. Als een van de zijden van de originele afbeelding kleiner is dan 320 pixels, geeft de interface een melding om een nieuwe afbeelding te selecteren. Als u wilt garanderen dat de geëxporteerde afbeelding van 512 × 512 pixels de originele afbeelding niet vergroot, geeft u `512` op.

## Afbeelding opslaan

De opslagknop bevindt zich in het omsluitende formulier. Wanneer de gebruiker op Opslaan klikt, haalt de aanroeper het bijsnijresultaat op via `file()`.

Na het focussen van de originele afbeelding kunt u met de pijltjestoetsen het selectiekader verplaatsen. Houd Shift ingedrukt om per pixel te fijnstellen. Gebruik de plustoets om het selectiekader te vergroten en de mintoets om het te verkleinen.

```js
const { stage, canvas, file, unmount } = ImgCrop(dom, url, (ready) => {
  save.disabled = !ready
})

const submit = async () => {
  const image = await file()
  if (image) return upload(image)
}
```

- `url` kan het huidige adres van de profielafbeelding zijn of een tijdelijk adres van een lokaal bestand. Voor afbeeldingen van een andere herkomst moet de afbeeldingsdienst de huidige pagina toestaan om deze via CORS te lezen. Klik op het uploadicoon rechts van het voorbeeld om opnieuw een JPG-, PNG- of WebP-afbeelding te selecteren.
- `onReady(ready)` is optioneel. Geef `false` door bij het starten van het laden of het wisselen van afbeelding. Tijdens het decoderen van de afbeelding wordt [Load](https://webc.site/zh/ui/Load) weergegeven. Pas nadat de afmetingen voldoen en de voorbeeldweergave is getekend, wordt `true` doorgegeven.
- `stage` toont de originele afbeelding en het selectiekader en ontvangt de toetsenbordfocus. `canvas` toont de bijsnijvoorbeeldweergave.
- `file()` geeft asynchroon een PNG-bestand van 512 × 512 pixels terug. Als de afbeelding nog niet klaar is, wordt `null` teruggegeven. De component is alleen verantwoordelijk voor het bijsnijden; het uploaden wordt door de aanroeper afgehandeld.
- `unmount()` verwijdert de component en geeft de tijdelijke adressen vrij die intern zijn aangemaakt bij het wisselen van afbeeldingen. De tijdelijke adressen die zijn doorgegeven, moeten na het verwijderen door de aanroeper worden vrijgegeven.
