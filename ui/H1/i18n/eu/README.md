# Zentratutako grabatu-gradiente goiburua

Orrialdearen goialdean erabiltzeko zentratutako izenburu nagusiaren eta azpi-izenburuaren konbinazioa; `background-clip: text` eta Crisp-en barne-itzalaren bidez, grabatutako testura argia lortzen da.

## Erabilera-adibidea

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Gailu anitzeko osagai-liburutegi minimalista')
```

## Parametroak eta itzulitako balioak

- `dom`: muntatzeko host-nodea
- `title`: izenburu nagusiaren testua
- `brief`: azpiizenburuaren testua
- `[setTitle, setBrief, unmount]` itzultzen ditu: izenburua eguneratzeko, sarrera eguneratzeko eta desmuntatzeko garbiketa-funtzioak.
