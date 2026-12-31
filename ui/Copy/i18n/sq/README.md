# Komponenti i butonit të ikonës për kopjim me një klik (me këshillë flluske dhe rikthim automatik)

Kur kaloni mbi elementin, shfaqet «Kopjo». Pas shkruarjes në clipboard, shfaqet «U kopjua»; kur shfletuesi e refuzon shkruarjen, shfaqet «Kopjimi dështoi». Njoftimi rikthehet automatikisht pas dy sekondash.

## Pika kryesore të integrimit

Transmetojeni funksionin që merr tekstin te `Copy(dom, textGet)`. Për shembull, për të kopjuar përmbajtjen e kutisë së hyrjes, përdorni `Copy(dom, () => input.value)`, kështu që vlera aktuale lexohet vetëm në klikim. Nuk ka nevojë për rimontim kur teksti ndryshon. Kur largoheni nga faqja, thirrni funksionin e çinstalimit që kthen.

## Shembull përdorimi

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Përshkrimi i parametrave

- `dom`：nyorësi i montimit
- `textGet()`：funksioni që lexon tekstin për t’u kopjuar me çdo klikim; duhet të kthejë një varg karakteresh
- Vlera e kthyer: funksioni pastrues `unmount()`, që shkatërron ngjarjet, kohëmatësin dhe abonimin ndaj gjuhës
