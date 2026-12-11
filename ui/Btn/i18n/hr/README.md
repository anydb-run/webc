# Sustav jedinstvenih gumba tekućeg stakla

Na temelju `Lg` tokena za dizajn osigurani su ujednačeni standardni gumbi, gumbi primarnih radnji, upozoravajući gumbi, okrugli gumbi alata i gumbi s ikonicama u retku.

## Primjeri uporabe

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Objašnjenje stilskih klasa

- `.Btn`: standardni stakleni gumb u obliku kapsule, podržava modifikatore `.Main` (primarna plava), `.Err` (upozoravajuća crvena) i `.Pill` (zaobljena pilula od tekućeg stakla)
- `.BtnC`: okrugli plutajući gumb alata dimenzija `44x44px`, podržava `.Sm` (kompaktan okrugli gumb dimenzija `28x28px`), ugrađeno mjesto za ikonicu `.Ico`
- `.BtnIco`: gumb s ikonicom u retku dimenzija `32x32px` (automatska zaštita od preklapanja)
