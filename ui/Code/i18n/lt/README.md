# Šviesios spalvos kodo demonstravimo konteineris ir kopijavimas vienu paspaudimu

Šviesios spalvos, švelniai gradientuotas stiklinio efekto kodo blokas ir vienos eilutės komandų langelis su įmontuotu `Copy` piktogramos kopijavimo mygtuku.

## Naudojimo pavyzdys

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Parametrai ir grąžinamosios reikšmės

- `dom`: tvirtinimo šakos mazgas
- `textGet`: kodo eilutė arba funkcija, grąžinanti eilutę `() => string`
- `lang`: neprivalomas kalbos žymuo
- `inline`: ar įjungti kompaktišką vienos eilutės komandų režimą, pagal nutylėjimą `false`
- Grąžinama `[setText, unmount]`: turinio atnaujinimo funkcija ir išmontavimo bei valymo funkcija
