# Einheitliches Liquid-Glass-Button-System

Basiert auf den `Lg`-Design-Tokens und stellt Buttons in einheitlicher Spezifikation bereit: Standardbuttons, Primäraktionsbuttons, Warnbuttons, runde Toolbuttons und Inline-Iconbuttons.

## Verwendungsbeispiel

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Beschreibung der Stilklassen

- `.Btn`: Standarder Glas-Kapselbutton, unterstützt die Modifikatoren `.Main` (primäres Blau), `.Err` (Warnrot) und `.Pill` (abgerundete, flüssig-glasartige Pille)
- `.BtnC`: Runder schwebender Werkzeugbutton mit `44x44px`, unterstützt `.Sm` (kompakter kleiner runder Button mit `28x28px`), enthält einen integrierten `.Ico`-Icon-Platzhalter
- `.BtnP`: Textpill-Button, der dieselbe Glas-Kapsel-Basis wie `.BtnC` verwendet (`44px` hoch, adaptive Breite); `.A` kennzeichnet den aktuellen Eintrag (Innenschatten)
- `.BtnIco`: Inline-Icon-Button mit `32x32px` (automatischer Kompressionsschutz)
