# Välj beskärningsområde på originalbilden

Klicka på miniatyren ovanför för att prova beskärning med fem olika bildförhållanden på originalbilden. När du byter exempel återgår markeringen till bildens mitt. Klicka på uppladdningsikonen nedan för att välja en lokal bild.

Originalbilden fyller beskärningsområdets bredd i sin ursprungliga proportion. Om bildens höjd överstiger 40 % av vyns höjd kan du skrolla för att se mer. På mobil kan du svepa uppåt eller nedåt utanför markeringen. Förhandsgransknings- och uppladdningsknapparna visas alltid under beskärningsområdet.

Dra i markeringen för att justera dess position, eller dra i något hörn och använd två fingrar för att justera storleken. Klicka utanför markeringen för att flytta den till den klickade positionen. Nedan visas en cirkulär profilbild i realtid. Vid export behålls bildens fyra hörn i en fyrkantig form.

## Minsta beskärningsstorlek

Den fjärde parametern i `ImgCrop(dom, url, onReady?, min_size?)` anger den minsta sidlängden för beskärningsramen på originalbilden, i pixlar, och ska vara ett positivt heltal. Standardvärdet beräknas utifrån en profilbild på 128 px som visas på en skärm med 2x upplösning, vilket ger en minsta sidlängd på 256 pixlar. Samma standard används på alla enheter, och det angivna värdet gäller direkt.

Till exempel kräver `ImgCrop(dom, url, undefined, 320)` att markeringen är minst 320 × 320 pixlar. Om någon sida av originalbilden är kortare än 320 pixlar visas en uppmaning att välja en annan bild. Om den exporterade bilden på 512 × 512 inte ska förstora originalbilden, ange `512`.

## Spara bilden

Spar-knappen placeras i det yttre formuläret. När användaren klickar på Spara hämtar anroparen beskärningsresultatet med hjälp av `file()`.

När fokus är inställt på originalbilden kan du flytta markeringen med piltangenterna. Håll ner Shift för att justera den pixel för pixel. Använd plustecknet för att göra markeringen större och minustecknet för att göra den mindre.

```js
const { stage, canvas, file, unmount } = ImgCrop(dom, url, (ready) => {
  save.disabled = !ready
})

const submit = async () => {
  const image = await file()
  if (image) return upload(image)
}
```

- `url` kan vara antingen den nuvarande profilbildens adress eller en tillfällig adress för en lokal fil. För bilder från en annan domän krävs att bildtjänsten tillåter den aktuella sidan att läsa bilden via CORS. Klicka på uppladdningsikonen till höger om förhandsgranskningen för att välja en ny JPG-, PNG- eller WebP-bild.
- `onReady(ready)` är valfri. Skicka `false` när laddning eller bildbyte påbörjas. Under bildavkodningen visas [Load](https://webc.site/zh/ui/Load). `true` skickas först när dimensionerna uppfyller kraven och förhandsgranskningen har ritats klart.
- `stage` visar originalbilden och markeringen och tar emot tangentbordsfokus. `canvas` visar förhandsgranskningen av den beskurna bilden.
- `file()` returnerar asynkront en PNG-fil på 512 × 512 pixlar. Om bilden ännu inte är klar returneras `null`. Komponentens enda ansvar är beskärning; uppladdning hanteras av anroparen.
- `unmount()` tar bort komponenten och frigör de tillfälliga adresser som skapats vid bildbyte. De tillfälliga adresser som skickats in ska frigöras av anroparen efter avmontering.
