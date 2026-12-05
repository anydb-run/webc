# Viegls divpusēju virtuālo pārklājošo ritināšanas joslu konteiners

Slēpt dzimto ritināšanas joslu un abos asos zīmēt peldošus vilces slīdņus, nodrošinot saderību ar Web un Lynx `scroll-view`.

## Lietošanas piemērs

```js
import Scroll from './Scroll/_.js'
import { $add, $div } from '@webc.site/web'

const [inner, unmount, sync] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametri un atgriežamās vērtības

- `dom`: ārējais saimniekmezgls ar fiksētu augstumu vai platumu
- axis: ritināšanas virziens, 'v' (vertikāli) vai 'h' (horizontāli)
- cls: pievienotais stilu klases nosaukums
- `[inner, unmount, sync]`: satura konteineri, iznīcināšanas funkciju un izmēra pārrēķināšanas funkciju
