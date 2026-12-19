# Ronde matglas-terugknoppie

'n Ronde matglas-terugknoppie wat ooreenstem met die spesifikasies van globale werkbalkknoppies, met ondersteuning vir skakeloorgange en pasgemaakte klikterugroeie.

## Sleutelpunte vir inskakeling

Jy hoef slegs `Back(dom, href)` oor te dra wanneer jy skakel. Wanneer jy by die roete inskakel, dra `onTap(event)` ook oor; die komponent sal die versteknavigasie van die skakel keer, en die terugroepfunksie bepaal die bestemming. Gebruik 'n leë adres vir suiwer knoppies. Roep die teruggegee ontkoppelingsfunksie aan wanneer jy navigasie verwyder.

## Gebruiksvoorbeeld

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Parameters en teruggawes

- `dom`: die gasherelement waaraan dit geheg word
- `href`: die oorgangskakeladres, met `'/'` as verstek; indien 'n leë string oorgedra word, word dit as 'n klikbare knoppie weergegee
- `onTap(e)`: opsionele klikterugroepfunksie
- Terugwaarde: `unmount()`, die skoonmaakfunksie wat die element verwyder en gebeurtenis- en taalintekeninge vrystel
