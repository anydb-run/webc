# Styles des badges de comptage et des pastilles de statut

Badge micro en forme de pilule en verre au style épuré (`.Badge`), partageant la surface vitrée (`--bg-ctl`), le contour fin et l'ombre douce avec `.BtnC`/`.BtnP`. Par défaut, il adopte une mise en page à chiffres tabulaires et intègre des variantes sémantiques standard, principale, réussite et avertissement.

## Points clés d'intégration

Après avoir importé les styles, il suffit d'ajouter `Badge` au nœud de comptage. Pour mettre à jour le nombre, modifiez directement le texte ; pour changer d'état, remplacez les classes comme `Ok` ou `Err`. Aucune initialisation ni abonnement n'est nécessaire. Lorsque vous utilisez des couleurs pour indiquer l'état, conservez également la description textuelle.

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
