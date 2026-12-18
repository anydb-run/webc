# Gaišā koda demonstrēšanas konteiners un kopēšana ar vienu klikšķi

Gaišs, viegli gradientēts stikla tekstūras koda bloks un vienas rindas komandu lodziņš ar iebūvētu pogu ar `Copy` ikonu kopēšanai.

## Lietošanas piemērs

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Parametri un atgriežamās vērtības

- `dom`: piesaistīšanas saimniekmezgls
- `text`: sākotnējā koda virkne, kuru vēlāk vietā atjaunina, izmantojot `setText(text)`
- `lang`: opcionāls valodas identifikators
- `inline`: vai aktivizēt kompaktu vienas rindas komandu režīmu, noklusējuma vērtība `false`
- atgriež `[setText, unmount]`: satura atjaunināšanas funkcija un atinstalēšanas tīrīšanas funkcija
