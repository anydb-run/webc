# Zenbaketa-insignien eta egoera-pilulen estiloak

Estilo hutseko beirazko pilula-formako txapa mikroa (`Badge`), `BtnC`/`BtnP` elementuekin beirazko azalera (`--bg-ctl`), ile-mintako ertzak eta itzal leunak partekatzen dituena; lehenestez, zenbakiak zabalera berdineko tipografiarekin erakusten ditu, eta bariante semantiko arruntak, nagusiak, arrakastatsuak eta abisukoak barne hartzen ditu

## Erabilera-adibideak

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Estilo-klaseen azalpena

- `Badge`: oinarrizko beirazko zenbaketa-pilula (`20px`-ko altuera), `tabular-nums` aktibatuta zenbakiak zabalera berdinean erakusteko
- `Badge.Main`: kolore nagusiko ertzeko testu-etiketa
- `Badge.Ok`: berdeko ertzeko testu-etiketa
- `Badge.Err`: gorriko ertzeko testu-etiketa
