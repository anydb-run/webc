# Einheitliches Liquid-Glass-Button-System

Basiert auf den `Lg`-Design-Tokens und stellt Buttons in einheitlicher Spezifikation bereit: Standardbuttons, Primäraktionsbuttons, Warnbuttons, runde Toolbuttons und Inline-Iconbuttons.

## Wichtige Punkte zur Anbindung

Im Einstiegspunkt der Komponente `./ui/Btn/_.js` importieren. Die Button-Events werden vom Aufrufer gebunden. Wenn eine Anfrage gesendet wird, `button.disabled = true` setzen und nach Abschluss entsprechend dem Geschäftsstatus wiederherstellen. Solange der Countdown für den Bestätigungscode läuft, den Button deaktiviert lassen. Icon-Buttons benötigen ein lesbares Label.

## Verwendungsbeispiel

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Beschreibung der Stilklassen

- `.Btn`: Standarder Glas-Kapselbutton, unterstützt die Modifikatoren `.Main` (primäres Blau), `.Err` (Warnrot) und `.Pill` (abgerundete, flüssig-glasartige Pille)
- `.Btn.Add` zeigt vor dem Text ein Pluszeichen an, dessen Farbe sich an die des Textes anpasst. Es bleibt bei Hover und Druck sichtbar. Kann mit `.Main` und `.LgBtn` kombiniert werden.
- `.Btn.Multiline`: Langer Text wird automatisch umgebrochen, der Button passt seine Höhe an den Inhalt an. Geeignet für nebeneinander liegende Aktionen auf schmalen Bildschirmen.
- `.BtnC`: Runder schwebender Werkzeugbutton mit `44x44px`, unterstützt `.Sm` (kompakter kleiner runder Button mit `28x28px`), enthält einen integrierten `.Ico`-Icon-Platzhalter
- `.BtnP`: Textpill-Button, der dieselbe Glas-Kapsel-Basis wie `.BtnC` verwendet (`44px` hoch, adaptive Breite); `.A` kennzeichnet den aktuellen Eintrag (Innenschatten)
- `.BtnIco`: Inline-Icon-Button mit `32x32px` (automatischer Kompressionsschutz)
