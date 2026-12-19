# Výber oblasti orezania na pôvodnom obrázku

Kliknutím na náhľad vyššie môžete vyskúšať orezanie pôvodného obrázka v piatich rôznych pomeroch strán. Pri prepnutí ukážky sa výberový rámec vráti do stredu obrázka. Ikonou nahrávania nižšie môžete vybrať lokálny obrázok.

Pôvodný obrázok v pomere strán zapĺňa celú šírku oblasti orezania. Ak výška obrázka presahuje 40 % výšky zobrazenia, možno ho posúvať; na mobilných zariadeniach môžete posúvať prstom nahor alebo nadol mimo výberového rámca. Tlačidlá náhľadu a nahrávania sú vždy umiestnené pod oblasťou orezania.

Pretiahnutím výberového rámca upravíte jeho polohu; pretiahnutím ktoréhokoľvek rohu alebo dvoma prstami upravíte jeho veľkosť. Kliknutím mimo rámca ho presuniete na dané miesto. Nižšie sa v reálnom čase zobrazuje náhľad okrúhleho profilového obrázka; pri exporte sa zachovajú všetky štyri rohy štvorca.

## Minimálna veľkosť orezania

Štvrtý parameter funkcie `ImgCrop(dom, url, onReady?, min_size?)` určuje minimálnu dĺžku strany výberového rámca na pôvodnom obrázku v pixeloch; treba zadať kladné celé číslo. Predvolaná hodnota vychádza zo zobrazenia profilového obrázka s veľkosťou 128 px na obrazovke s dvojnásobným rozlíšením, takže minimálna strana má 256 pixelov. Na rôznych zariadeniach sa používa rovnaký štandard a zadaná hodnota sa použije priamo.

Napríklad `ImgCrop(dom, url, undefined, 320)` vyžaduje, aby mal výberový rámec aspoň 320 × 320 pixelov. Ak ktorákoľvek strana pôvodného obrázka nemá aspoň 320 pixelov, používateľovi sa zobrazí výzva na výber iného obrázka. Ak chcete zabezpečiť, aby sa pri exporte obrázka s rozmermi 512 × 512 pôvodný obrázok nezväčšoval, zadajte `512`.

## Uloženie obrázka

Tlačidlo uloženia sa nachádza vo vonkajšom formulári. Keď používateľ klikne na Uložiť, volajúci kód následne pomocou `file()` získa výsledok orezania.

Po zameraní na pôvodný obrázok môžete výberový rámec presúvať šípkami; po stlačení klávesu Shift ho môžete jemne posúvať po jednotlivých pixeloch. Klávesom plus rámec zväčšíte a klávesom mínus zmenšíte.

```js
const { stage, canvas, file, unmount } = ImgCrop(dom, url, (ready) => {
  save.disabled = !ready
})

const submit = async () => {
  const image = await file()
  if (image) return upload(image)
}
```

- `url` môže obsahovať adresu aktuálneho profilového obrázka alebo dočasnú adresu lokálneho súboru. Obrázky z iných domén musia byť dostupné cez službu, ktorá tejto stránke umožňuje načítanie prostredníctvom CORS. Kliknutím na ikonu nahrávania napravo od náhľadu môžete znova vybrať obrázok vo formáte JPG, PNG alebo WebP.
- `onReady(ready)` je voliteľný. Počas načítavania alebo výmeny obrázka sa odovzdá hodnota `false`. Počas dekódovania obrázka sa zobrazuje [Load](https://webc.site/zh/ui/Load) a hodnota `true` sa odovzdá až po overení rozmerov a vykreslení náhľadu.
- `stage` zobrazuje pôvodný obrázok a výberový rámec a prijíma klávesnicové zameranie. `canvas` zobrazuje náhľad orezaného obrázka.
- `file()` asynchrónne vráti PNG súbor s rozmermi 512 × 512. Ak obrázok ešte nie je pripravený, vráti `null`. Komponent zodpovedá iba za orezanie; nahrávanie zabezpečuje volajúci kód.
- `unmount()` odstráni komponent a uvoľní dočasné adresy vytvorené pri výmene obrázkov. Dočasné adresy odovzdané volajúcemu kódu musí tento kód uvoľniť po odmontovaní.
