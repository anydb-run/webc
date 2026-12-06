# Metalezko gradientearen bidez erdian kokatutako izenburu-burua

Orriaren goiko aldean erdian kokatutako izenburu nagusiaren eta azpiizenburuaren konbinazioa, metalezko gradiente fineko testura eta pisu arineko sarrera-tipografia dituena.

## Erabilera-adibidea

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Gailu anitzeko osagai-liburutegi minimalista')
```

## Parametroak eta itzulitako balioak

- `dom`: muntatzeko host-nodea
- `title`: izenburu nagusiaren testua
- `brief`: azpiizenburuaren testua
- `[setTitle, setBrief, unmount]` itzultzen ditu: izenburua eguneratzeko, sarrera eguneratzeko eta desmuntatzeko garbiketa-funtzioak.
