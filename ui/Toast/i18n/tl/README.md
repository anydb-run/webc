# Nakasalansan na magaan na message bar (sumusuporta sa normal at error state)

Sa itaas na kanang sulok ng screen, ipinapakita ang mga nakatagpo na floating na bar ng mensahe na maaaring saradhin nang manu-man o awtomatikong mawawala, at angkop sa Web at Lynx.

## Halimbawa ng paggamit

```js
import { toast, toastErr } from './Toast/_.js'

Nai-save na ang mga pagbabago
toastErr('Hindi nabuo ang network request')
```

## Mga Parameter at Export

- Nagpapakita ng prompt bar at nagbabalik ng `close()` function para isara ito; kapag `timeout_s = 0`, hindi ito kusang nagsasara
- Nagpapakita ng prompt bar na may pulang istilo para sa error
- Ang default export ay kapareho ng `toast`
