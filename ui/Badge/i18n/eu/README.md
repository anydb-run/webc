# Zenbaketa-insignien eta egoera-pilulen estiloak

Estilo hutseko beirazko pilula-formako txapa mikroa (`Badge`), `BtnC`/`BtnP` elementuekin beirazko azalera (`--bg-ctl`), ile-mintako ertzak eta itzal leunak partekatzen dituena; lehenestez, zenbakiak zabalera berdineko tipografiarekin erakusten ditu, eta bariante semantiko arruntak, nagusiak, arrakastatsuak eta abisukoak barne hartzen ditu

## Integratzeko gako-puntuak

Estiloak inportatu ondoren, `Badge` zenbaketa-nodora gehitu besterik ez da. Kopurua eguneratzean testua zuzenean aldatu; egoera aldatzean `Ok`, `Err` etab. klaseak ordu ordezkatu, hasieratze edo harpidetzarik beharrik gabe. Egoera koloreez adieraztean, testuzko azalpena ere gorde.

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
