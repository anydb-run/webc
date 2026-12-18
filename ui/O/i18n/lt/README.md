# Mėlyno žiedo skilties antraštėlė

Šviesus skyriaus pavadinimas su tuščiaviduriu mėlynu žiedu, pažymėtu `#0071e3`, dešinėje pusėje palaikantis papildomų valdiklių lizdų tvirtinimą.

## Naudojimo pavyzdys

```js
const [setTitle, unmount] = O(section_el, 'Komponento dokumentacija')
```

## Parametrai ir grąžinamosios reikšmės

- `dom`: tvirtinimo šakninis mazgas
- `title`: pavadinimo tekstas
- `rightRender(extra)`: neprivaloma dešiniojo lizdo atvaizdavimo funkcija, galinti grąžinti valymo funkciją
- Grąžinama `[setTitle, unmount]`: pavadinimo atnaujinimo funkcija ir pašalinimo valymo funkcija
