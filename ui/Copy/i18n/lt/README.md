# Vieno paspaudimo piktogramos kopijavimo mygtuko komponentas (su oro pagalve ir automatiniu atstatymu)

Kompaktiškas piktogramos kopijavimo valdiklis, kurio būseną po užlaikymo ar paspaudimo rodo šmėkštanti oro pagalvė, o po dviejų sekundžių jis automatiškai atkuriamas.

## Naudojimo pavyzdys

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Parametrų aprašymas

- `dom`: tvirtinimo tikslinis mazgas
- `textGet()`：funkcija, skaitanti kopijuotiną tekstą kiekvieno paspaudimo metu ir privalanti grąžinti eilutę
- Grąžinama vertė: `unmount()` valymo funkcija, sunaikinanti įvykius, laikmatį ir kalbos prenumeratą
