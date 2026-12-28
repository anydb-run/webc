# Zentratutako grabatu-gradiente goiburua

Orrialdearen goialdean erabiltzeko zentratutako izenburu nagusiaren eta azpi-izenburuaren konbinazioa; `background-clip: text` eta Crisp-en barne-itzalaren bidez, grabatutako testura argia lortzen da.

## Integrazio-puntu nagusiak

Muntatu ondoren, deitu `init(title, brief?)` titulua eta azpititulua sinkronikoki ezartzeko. Bigarren argumentua baztertzen bada, azpititulua garbituko da. Hizkuntza aldatzean jatorrizko nodoa mantenduko da, eta orria suntsitzean `unmount()` deitu behar da.

## Erabilera-adibidea

```js
const [init, unmount] = H1(host)
init('WebC', 'Plataformaren arteko osagaien liburutegi minimalista')
```

## Parametroak eta itzulitako balioak

- `dom`: muntatzeko host-nodea
- `title`: izenburu nagusiaren testua
- `brief`: azpiizenburuaren testua
- `[init, unmount]` itzultzen du, edukia eguneratzeko eta osagaia deskonektatzeko
