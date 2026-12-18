# Komponenti i butonit të ikonës për kopjim me një klik (me këshillë flluske dhe rikthim automatik)

Kontroll kompakt i kopjimit me ikonë; pas mbajtjes së kursorit mbi të ose klikimit, shfaq statusin përmes një flluske lundruese dhe rikthehet automatikisht pas dy sekondash.

## Shembull përdorimi

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Përshkrimi i parametrave

- `dom`：nyorësi i montimit
- `textGet()`：funksioni që lexon tekstin për t’u kopjuar me çdo klikim; duhet të kthejë një varg karakteresh
- Vlera e kthyer: funksioni pastrues `unmount()`, që shkatërron ngjarjet, kohëmatësin dhe abonimin ndaj gjuhës
