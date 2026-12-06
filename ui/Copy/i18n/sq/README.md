# Komponenti i butonit të ikonës për kopjim me një klik (me këshillë flluske dhe rikthim automatik)

Kontroll kompakt i kopjimit me ikonë; pas mbajtjes së kursorit mbi të ose klikimit, shfaq statusin përmes një flluske lundruese dhe rikthehet automatikisht pas dy sekondash.

## Shembull përdorimi

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Përshkrimi i parametrave

- `dom`：nyorësi i montimit
- `textGet`: vargu për t'u kopjuar ose funksioni për leximin e tekstit `() => string`
- Vlera e kthyer: funksioni pastrues `unmount()`, që shkatërron ngjarjet, kohëmatësin dhe abonimin ndaj gjuhës
