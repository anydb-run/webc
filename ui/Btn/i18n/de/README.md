# Einheitliches Liquid-Glass-Button-System

Basiert auf den `Lg`-Design-Tokens und stellt Buttons in einheitlicher Spezifikation bereit: Standardbuttons, Primäraktionsbuttons, Warnbuttons, runde Toolbuttons und Inline-Iconbuttons.

## Verwendungsbeispiel

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Beschreibung der Stilklassen

- `.Btn`: Standard-Glas-Kapselbutton, unterstützt die Modifier `.Main` (Hauptblau) und `.Err` (Warnrot)
- `.BtnC`: `44x44px` runder schwebender Toolbutton, mit integriertem `.Ico`-Icon-Platzhalter
- `.BtnIco`: `32x32px` kompakter Inline-Iconbutton (automatisch druckbeständig)
