# Sustav jedinstvenih gumba tekućeg stakla

Na temelju `Lg` tokena za dizajn osigurani su ujednačeni standardni gumbi, gumbi primarnih radnji, upozoravajući gumbi, okrugli gumbi alata i gumbi s ikonicama u retku.

## Ključne točke integracije

U ulaznu točku komponente uvezite `./ui/Btn/_.js`. Događaje gumba povezuje pozivatelj. Pri slanju zahtjeva postavite `button.disabled = true`, a nakon završetka vratite stanje prema poslovnoj logici. Dok odbrojavanje koda potvrde još traje, gumb treba ostati onemogućen. Ikonični gumbi moraju imati čitljivu oznaku.

## Primjeri uporabe

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Objašnjenje stilskih klasa

- `.Btn`: standardni stakleni gumb u obliku kapsule, podržava modifikatore `.Main` (primarna plava), `.Err` (upozoravajuća crvena) i `.Pill` (zaobljena pilula od tekućeg stakla)
- `.Btn.Add` ispred teksta prikazuje znak plus čija se boja mijenja zajedno s bojom teksta; ostaje vidljiv pri navođenju i pritisku. Može se kombinirati s `.Main` i `.LgBtn`.
- `.Btn.Multiline`: dugi tekst automatski se prelama, a gumb se po visini prilagodi sadržaju; prikladan je za usporedne radnje na uskim zaslonima.
- `.BtnC`: okrugli plutajući gumb alata dimenzija `44x44px`, podržava `.Sm` (kompaktan okrugli gumb dimenzija `28x28px`), ugrađeno mjesto za ikonicu `.Ico`
- `.BtnP`：Dijeli isti temelj od staklenih kapsula s `.BtnC` za tekstualne gumbe u obliku pilule (visina `44px`, širina se prilagođava), a `.A` označava trenutačni stavku (unutarnja sjena)
- `.BtnIco`: gumb s ikonicom u retku dimenzija `32x32px` (automatska zaštita od preklapanja)
