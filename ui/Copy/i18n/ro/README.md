# Componentă buton pictogramă de copiere cu un singur clic (cu indicație tip balon și resetare automată)

Control compact de copiere cu pictogramă, care la trecerea cursorului sau la clic afișează starea printr-un balon flotant și revine automat după două secunde.

## Exemplu de utilizare

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Descrierea parametrilor

- `dom`: nodul țintă de montare
- `textGet`: șirul de copiat sau funcția care citește textul `() => string`
- Valoare returnată: funcția de curățare `unmount()`, care distruge evenimentele, temporizatoarele și abonarea la limbă
