# Şêweyên nîşanên hejmartinê û tabletên rewşê

Nîşana hîla biçûk a camê nîm-şefal bi şêweya saf (`.Badge`), bi bingeha rengê sivik, xêta tenik û ronahiya bihûl a serê ve tê çêkirin, bi awayekî xwebixwe çêkirina hejmarên `11px` firehi wekhev bikar tîne, û pênc guhêrbarên wateyî yên bingehîn, rengê sereke, serkeftin, hişyarî û xeletî tê de hene.

## Xalên sereke yên girêdanê

Piştî barkirina şêweyan, tenê `Badge`ê li xala hejmarê zêde bikin. Dema hejmar tê nûkirin, rasterast nivîsê biguherînin; dema rewş diguhere, polên wekî `Ok` û `Err` biguherînin, lê destpêkkirin an abonebûn pêwîst nîne. Dema ku bi reng rewş were nîşandan, ravekirina nivîskî jî bihêlin.

## Mînakên bikaranînê

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Şiroveya polên şêweyê

- `.Badge`: Hîla hejmarê camê bingehîn (bilindiya `20px`, mezinahiya nivîsê `11px`), `tabular-nums` hejmarên firehi wekhev çalak dike
- `.Badge.Main`: Nîşana bi bingeha sivik a rengê sereke û xêta rengkirî
- `.Badge.Ok`: Nîşana bi bingeha sivik a keske û xêta rengkirî
- `.Badge.Warn`: Nîşana bi bingeha sivik a range û xêta rengkirî
- `.Badge.Err`: Nîşana bi bingeha sivik a sor û xêta rengkirî
