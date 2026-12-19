# Mėlyno žiedo skilties antraštėlė

Šviesus skyriaus pavadinimas su tuščiaviduriu mėlynu žiedu, pažymėtu `#0071e3`, dešinėje pusėje palaikantis papildomų valdiklių lizdų tvirtinimą.

## Prijungimo pagrindai

Pakanka perduoti `O(dom, title)`, kad būtų sugeneruota skyrio antraštė. Jei dešinėje pusėje reikia veiksmų mygtukų, pateikite `rightRender(extra)`, o įvykių atjungimo funkciją kaip grąžinamąją vertę perduokite antraštės komponentui valymui. Atnaujinant antraštę per `setTitle(text)`, dešinės pusės turinys išlieka.

## Naudojimo pavyzdys

```js
const [setTitle, unmount] = O(section_el, 'Komponento dokumentacija')
```

## Parametrai ir grąžinamosios reikšmės

- `dom`: tvirtinimo šakninis mazgas
- `title`: pavadinimo tekstas
- `rightRender(extra)`: neprivaloma dešiniojo lizdo atvaizdavimo funkcija, galinti grąžinti valymo funkciją
- Grąžinama `[setTitle, unmount]`: pavadinimo atnaujinimo funkcija ir pašalinimo valymo funkcija
