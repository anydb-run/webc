# Styles des badges de comptage et des pastilles de statut

Badge micro en forme de pilule en verre au style épuré (`.Badge`), partageant la surface vitrée (`--bg-ctl`), le contour fin et l'ombre douce avec `.BtnC`/`.BtnP`. Par défaut, il adopte une mise en page à chiffres tabulaires et intègre des variantes sémantiques standard, principale, réussite et avertissement.

## Exemples d'utilisation

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Description des classes de style

- `.Badge` : pilule de comptage de base en verre (hauteur `20px`), avec chiffres tabulaires via `tabular-nums`
- `.Badge.Main` : libellé textuel à contour de couleur principale
- `.Badge.Ok` : libellé textuel à contour vert
- `.Badge.Err` : libellé textuel à contour rouge
