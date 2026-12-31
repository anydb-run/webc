# Naatlose sydelike sagte-lig-doek-agtergrond

Verskaf 'n eenvormige lig-grys-wit sydelike sagte-lig-agtergrond en basiese opmaakherstel vir die hele webwerf; kan deur middel van `.Bg` hergebruik word in onafhanklike doekhouers.

## Toegangspunte

Voer `import './ui/Bg/_.js'` een keer in die toepassingseingang in om die agtergrond- en lettertipe-reëls vir die hele bladsy toe te pas. Gebruik die `Bg`-klas vir lokale houers. Daar is geen montering-ronthale of ontkoppelings-handvatsels nie.

## Gebruiksvoorbeeld

```js
const canvas = $div('Bg')
```

## Stylverduideliking

- Stel in `@layer base` eenvormig `html, :host` se globale sans-serif-variabele lettertipe `t`, gladde rolwerk en lettertipeverfyning vas, sonder om komponente se plaaslike voorrang te oorskry
- Stel outomaties `html, body` se vaste uitsigraam-agtergrond `svg/bg.svg` en hoofinkkleur `var(--c-ink, #111)` vas
- Konfigureer eenvormig die ewebreedte-lettertipe `c` vir `code, kbd, samp, pre` en die `.Mono`-hulpsklas (insluitend `.Mono > input` / `.Mono > textarea`), en skakel `font-family: inherit` vir vormbeheerders in
- Die stylklas `.Bg` kan direk gebruik word om die agtergrond van plaaslike blokke te vul
