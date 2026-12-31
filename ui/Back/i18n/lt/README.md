# Apvalus matinis grįžimo mygtukas

Apvalus matinis grįžimo mygtukas, atitinkantis globalių įrankių mygtukų specifikaciją, palaikantis nuorodų perėjimą ir pasirinktinius paspaudimo grįžtamuosius skambučius.

## Prieigos pagrindai

Jungiant nuorodą tereikia perduoti `Back(dom, href)`. Prijungiant maršrutą pridėkite dar `onTap(event)` – komponentas užkirs kelią numatytajai nuorodos perkėlai, o kryptį nulems atšakos funkcija. Švariam mygtukui naudokite tuščią adresą. Pašalinant navigaciją, iškvieskite grąžinamą atjungimo funkciją.

## Naudojimo pavyzdys

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Parametrai ir grąžinamosios reikšmės

- `dom`：tvirtinimo šeimininko mazgas
- `href`：perėjimo nuorodos adresas, pagal nutylėjimą – `'/'`; pateikus tuščią eilutę, atvaizduojamas kaip paspaudžiamas mygtukas
- `onTap(e)`：pasirinktinis paspaudimo grįžtamasis skambutis
- Grąžinama reikšmė：`unmount()` valymo funkcija, pašalinanti mazgą ir atlaisvinanti įvykių bei kalbos prenumeratas
