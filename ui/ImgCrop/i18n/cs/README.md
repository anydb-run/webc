# Vyberte oblast oříznutí na původním obrázku

Kliknutím na náhled nahoře můžete vyzkoušet oříznutí původního obrázku v pěti různých poměrech stran. Při přepnutí ukázky se rámeček výběru vrátí do středu obrázku. Ikona nahrávání dole slouží k výběru místního obrázku.

Původní obrázek se v poměru stran rozprostře přes celou šířku oblasti oříznutí. Přesáhne-li výška obrázku 40 % výšky zobrazení, lze jej posouvat; na mobilním zařízení lze posouvat nahoru a dolů i mimo rámeček výběru. Tlačítka náhledu a nahrávání jsou vždy umístěna pod oblastí oříznutí.

Přetažením rámečku výběru upravíte jeho polohu; přetažením kteréhokoli rohu nebo dvěma prsty upravíte jeho velikost. Kliknutím mimo rámeček jej přesunete na dané místo. Dole se v reálném čase zobrazuje náhled kulatého avatara; při exportu se zachovají všechny čtyři rohy čtverce.

## Minimální rozměr oříznutí

Čtvrtým parametrem funkce `ImgCrop(dom, url, onReady?, min_size?)` je minimální délka strany rámečku oříznutí na původním obrázku v pixelech; předávejte kladné celé číslo. Výchozí hodnota vychází ze zobrazení avatara o velikosti 128 px na displeji s dvojnásobným rozlišením, takže minimální délka strany činí 256 px. Na různých zařízeních se používá stejný standard a předaná hodnota se použije přímo.

Například `ImgCrop(dom, url, undefined, 320)` požaduje, aby měl rámeček výběru alespoň 320 × 320 px. Pokud kterákoli strana původního obrázku nemá alespoň 320 px, rozhraní vyzve k výběru jiného obrázku. Chcete-li zajistit, aby se při exportu obrázku 512 × 512 původní obrázek nezvětšoval, předávejte `512`.

## Uložení obrázku

Tlačítko Uložit se nachází ve vnějším formuláři. Po kliknutí uživatele na Uložit může volající prostřednictvím `file()` získat výsledek oříznutí.

Po zaměření na původní obrázek můžete rámeček výběru posouvat klávesami se šipkami; podržením klávesy Shift jej jemně posunete po jednotlivých pixelech. Klávesou plus rámeček rozšíříte a klávesou minus zmenšíte.

```js
const { stage, canvas, file, unmount } = ImgCrop(dom, url, (ready) => {
  save.disabled = !ready
})

const submit = async () => {
  const image = await file()
  if (image) return upload(image)
}
```

- `url` může obsahovat adresu aktuálního avatara nebo dočasnou adresu místního souboru. Obrázky z cizích domén musí být dostupné prostřednictvím CORS, což znamená, že obrázková služba musí aktuální stránce umožnit jejich načtení. Kliknutím na ikonu nahrávání napravo od náhledu můžete znovu vybrat obrázek ve formátu JPG, PNG nebo WebP.
- `onReady(ready)` je volitelný. Při zahájení načítání nebo změně obrázku se předá `false`. Během dekódování obrázku se zobrazí [Load](https://webc.site/zh/ui/Load) a `true` se předá až poté, co jsou rozměry v pořádku a náhled je vykreslen.
- `stage` zobrazuje původní obrázek a rámeček výběru a přebírá klávesnicové zaměření. `canvas` zobrazuje náhled oříznutí.
- `file()` asynchronně vrátí soubor PNG o velikosti 512 × 512. Dokud nebude obrázek připraven, vrátí `null`. Komponenta odpovídá pouze za oříznutí; nahrávání zajišťuje volající.
- `unmount()` odstraní komponentu a uvolní dočasné adresy vytvořené při interní změně obrázku. Dočasné adresy předané volajícím musí být po odmontování uvolněny volajícím.
