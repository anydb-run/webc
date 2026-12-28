# Viegls virtuālā pārklājuma ritināšanas joslas konteiners

Slēpj dzimto ritināšanas joslu un abos asīs uztēļ peldošus velkamus slīdņus.

## Pievienošanas pamatprincipi

Vispirms saimniekelementam atvēliet ritināmu augstumu vai platumu, pēc tam apakšsatura elementu pievienojiet atgrieztajam `inner`. Pēc satura asinhronas ievietošanas, dzēšanas vai pāreja no slēptas uz redzamo izsauciet `sync()`, lai atjauninātu ritināšanas joslu. Atinstalēšanas laikā vispirms notīriet apakšsatura elementus, pēc tam izsauciet `unmount()`.

## Lietošanas piemērs

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametri un atgriežamās vērtības

- `dom`: ārējais saimniekmezgls ar fiksētu augstumu vai platumu
- axis: ritināšanas virziens, 'v' (vertikāli) vai 'h' (horizontāli)
- `cls` ir papildu stilu klases nosaukums. Vertikālajiem sarakstiem ar ne noteiktu augstumu (piem., nolaižamajiem sarakstiem) var izmantot `Scroll(container, 'v', 'Fit')`, un saknes mezglā `.Scroll.V.Fit` iestatīt `max-height`. Ja satura ir maz, augstums sarūk līdz satura apjomam; pārsniedzot augstuma robežu, ritināšanas joslai automātiski tiek atvēlēta vieta.
- Atgriež `[inner, sync, unmount]`: satura konteineru, izmēru pārrēķina funkciju un iznīcināšanas funkciju
- Ja nepieciešams klausīties ritināšanas, pozicionēšanas vai atiestatīšanas notikumus, izmantojiet nosaukto eksportu `scrollView(inner)`, lai iegūtu faktisko ritināšanas mezglu.
