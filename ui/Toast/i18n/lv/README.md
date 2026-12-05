# Stackējama viegla paziņojumu josla (atbalsta parasto un kļūdas stāvokli)

Augšējā labajā ekrāna stūrī kaudzē tiek parādītas ziņojumu joslas, kuras var slēgt manuāli vai kuras pazūd automātiski; tās ir saderīgas gan ar Web, gan ar Lynx.

## 1. izmantošanas piemērs

```js
import { toast, toastErr } from './Toast/_.js'

2. toast('Izmaiņas saglabātas', 3)
Tīkla pieprasījums neizdevās
```

## Parametri un izvade

- parāda paziņojuma joslu un atgriež aizvēršanas funkciju `close()`; ja `timeout_s = 0`, tā netiek aizvērta automātiski
- parāda sarkanā kļūdas stilā noformētu paziņojuma joslu
- noklusējuma eksports ir tāds pats kā `toast`
