# Komponenti i butonit të kopjimit me një klikim (me njoftim të statusit të suksesit dhe rikthim automatik)

Kontrolli i kopjimit ndërplatformë, i cili funksionon në Web dhe Lynx përmes së njëjtës set parash funksionale.

## Shembull përdorimi

```js
import Copy from './Copy/_.js'

const unmount = Copy(container, () => 'https://webc.site')
```

## Përshkrimi i parametrave

- `dom`：nyorësi i montimit
- `textGet`：funksioni `() => string` që lexon tekstin për t’u kopjuar kur klikohet “Kopjo”
- Vlera e kthyer: funksioni pastrues `unmount()`, shkatërrimi i eventeve dhe abonimi i gjuhës
