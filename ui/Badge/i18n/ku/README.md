# Şêweyên nîşanên hejmartinê û tabletên rewşê

Badgeya derziyê ya biçûk a şûşeyî ya bi şêwaza safî (`.Badge`), bi `.BtnC`/`.BtnP` re rûyê şûşeyî (`--bg-ctl`), sînorê qirrî û siyên nerm parve dike, bi awayê xwezayî nivîsandina hejmarên bi firehiya wekhev, guhertoyên wateyî yên asayî, rengê sereke, serkeftin û hişyarî di nav xwe de dihewîne.

## Xalên sereke yên girêdanê

Piştî barkirina şêweyan, tenê `Badge`ê li xala hejmarê zêde bikin. Dema hejmar tê nûkirin, rasterast nivîsê biguherînin; dema rewş diguhere, polên wekî `Ok` û `Err` biguherînin, lê destpêkkirin an abonebûn pêwîst nîne. Dema ku bi reng rewş were nîşandan, ravekirina nivîskî jî bihêlin.

## Mînakên bikaranînê

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Şiroveya polên şêweyê

- `.Badge`: Badgeya bingehîn a şûşeyî ya jimartinê (bilindahiya `20px`), `tabular-nums` ji bo hejmarên bi firehiya wekhev çalak dike
- `.Badge.Main`: Etîketa nivîsê ya bi qeraxa rengê sereke
- `.Badge.Ok`: Etîketa nivîsê ya bi qeraxa kesk
- `.Badge.Err`: Etîketa nivîsê ya bi qeraxa sor
