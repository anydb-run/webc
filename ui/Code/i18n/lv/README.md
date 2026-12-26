# Gaišā koda demonstrēšanas konteiners un kopēšana ar vienu klikšķi

Gaišs, viegli gradientēts stikla tekstūras koda bloks un vienas rindas komandu lodziņš ar iebūvētu pogu ar `Copy` ikonu kopēšanai.

## Pievienošanas pamatprincipi

Ja tiek parādīts tikai viens teksta fragments, izmantojiet `Code(dom, text)`. Valodas norādi un rindas iekšējo režīmu var izlaist. Mainoties komandai, tieši izsauciet `setText(next)`; kopēšanas poga nolasīs atjaunināto saturu. Noņemot koda bloku, izsauciet `unmount()`, lai vienlaikus iztīrītu kopēšanas mijiedarbību.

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
- Ja jau pastāv koda mezgls, ar nosaukumu eksportu `codeCopy(root, code)` pievienojiet konteineram kopēšanas pogu. Izsaucot atgriezto tīrīšanas funkciju, poga tiek noņemta, bet sākotnējais kods tiek saglabāts.
