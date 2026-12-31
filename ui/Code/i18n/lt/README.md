# Šviesios spalvos kodo demonstravimo konteineris ir kopijavimas vienu paspaudimu

Šviesios spalvos, švelniai gradientuotas stiklinio efekto kodo blokas ir vienos eilutės komandų langelis su įmontuotu `Copy` piktogramos kopijavimo mygtuku.

## Prieigos pagrindai

Kai rodomas tik vienas teksto fragmentas, naudokite `Code(dom, text)`. Kalbos žymą ir įterptąjį režimą galima praleisti. Kai komanda pasikeičia, tiesiogiai iškvieskite `setText(next)`, o kopijavimo mygtukas perskaitys atnaujintą turinį. Pašalinant kodų bloką, iškvieskite `unmount()`, kad kartu pašalintumėte kopijavimo sąveiką.

## Naudojimo pavyzdys

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Parametrai ir grąžinamosios reikšmės

- `dom`: tvirtinimo šakos mazgas
- `text`：pradinė kodo eilutė, vėliau vietoje atnaujinama naudojant `setText(text)`
- `lang`: neprivalomas kalbos žymuo
- `inline`: ar įjungti kompaktišką vienos eilutės komandų režimą, pagal nutylėjimą `false`
- Grąžinama `[setText, unmount]`: turinio atnaujinimo funkcija ir išmontavimo bei valymo funkcija
- Jei jau yra kodų mazgas, naudokite pavadinintą eksportą `codeCopy(root, code)`, kad pridėtumėte kopijavimo mygtuką prie konteinerio. Iškvietus grąžinamą valymo funkciją, mygtukas pašalinamas, o originalus kodas išsaugomas.
