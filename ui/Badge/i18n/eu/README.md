# Zenbaketa-insignien eta egoera-pilulen estiloak

Estilu puruko beira erdibeira pila-txiko badge (`.Badge`), oinarriz kolore lausoa, muga mehea eta goiko mikro-distira konbinatuz; lehenespenez `11px` zabalera berdinetako zenbaki-tipografia erabiltzen du, eta bost bariante semantiko barne ditu: arrunta, nagusia, arrakasta, abisua eta akatsa.

## Integratzeko gako-puntuak

Estiloak inportatu ondoren, `Badge` zenbaketa-nodora gehitu besterik ez da. Kopurua eguneratzean testua zuzenean aldatu; egoera aldatzean `Ok`, `Err` etab. klaseak ordu ordezkatu, hasieratze edo harpidetzarik beharrik gabe. Egoera koloreez adieraztean, testuzko azalpena ere gorde.

## Erabilera-adibideak

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Estilo-klaseen azalpena

- `.Badge`: beira oinarrizko zenbaketa-pila (`20px` altuera, `11px` tipografia-tamaina), `tabular-nums` zabalera berdinetako zenbakiak gaituzten
- `.Badge.Main`: nagusi-koloreko oinarriz kolore lausoa eta muga duen etiketa
- `.Badge.Ok`: berdeko oinarriz kolore lausoa eta muga duen etiketa
- `.Badge.Warn`: umberko oinarriz kolore lausoa eta muga duen etiketa
- `.Badge.Err`: gorriko oinarriz kolore lausoa eta muga duen etiketa
