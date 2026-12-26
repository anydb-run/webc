# Lokal na Persistent na Pagbasa at Pagsulat ng Key-Value

Ligtas na pag-encapsulate ng pagbasa at pagsulat ng string sa `localStorage` ng browser, na compatible sa SSR o sa mga environment na walang pahintulot sa storage.

## Mga Pangunahing Punto sa Pag-access

Magpasa ng hindi blangkong storage key at value string. Ang `storeRead(key)` ay nagbabalik ng blangkong string kapag walang record o hindi magagamit ang storage. Kapag kailangang i-save ang structured data, ang caller ang pipili ng paraan ng encoding. Gumamit ng magkakaibang key para sa bawat component upang maiwasan ang pag-overwrite sa mga preference ng iba.

## Halimbawa ng Paggamit

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## Mga Inilabas na Interface

- `storeRead(key)`：Magbasa ng string key-value; kung walang storage environment o walang value, magbabalik ng empty string
- `storeWrite(key, val)`：Magsulat ng string key-value; kung walang laman ang `key` o hindi ito suportado ng environment, tahimik na lalaktawan
