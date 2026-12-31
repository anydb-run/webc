# Vieno paspaudimo piktogramos kopijavimo mygtuko komponentas (su oro pagalve ir automatiniu atstatymu)

Užvedus pelę rodomas „Kopijuoti". Įrašius į iškarpinę rodomas „Nukopijuota", o naršyklei atsisakius įrašyti – „Nepavyko nukopijuoti". Pranešimas automatiškai atstatomas po dviejų sekundžių.

## Integravimo esmė

Į `Copy(dom, textGet)` perduokite funkciją, gaunančią tekstą. Pavyzdžiui, norint nukopijuoti įvesties lauko turinį, naudokite `Copy(dom, () => input.value)`, kad dabartinė vertė būtų perskaityta tik paspaudus. Tekstui pasikeitus, komponento naujai jungti nereikia. Išėjus iš puslapio, iškvieskite grąžinamą atjungimo funkciją.

## Naudojimo pavyzdys

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Parametrų aprašymas

- `dom`: tvirtinimo tikslinis mazgas
- `textGet()`：funkcija, skaitanti kopijuotiną tekstą kiekvieno paspaudimo metu ir privalanti grąžinti eilutę
- Grąžinama vertė: `unmount()` valymo funkcija, sunaikinanti įvykius, laikmatį ir kalbos prenumeratą
