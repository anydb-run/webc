# Selector dropdown nativ, ușor

Un control dropdown ușor care superpune un `select` nativ transparent peste etichete neutre, de tip sticlă, oferind o experiență pop-up nativă atât pe desktop, cât și pe mobil.

## Exemplu de utilizare

```js
const [setVal, getVal, unmount] = Select(
  host,
  ['bun', 'npx', 'deno'],
  'bun',
  (val) => console.log(val)
)
```

## Parametri și valori returnate

- `dom`: nodul gazdă pentru montare
- `opt_li`: lista de opțiuni, acceptă un tablou de șiruri de caractere sau un tablou bidimensional `[value, label]`
- `val`: valoarea selectată implicit
- `onChange(val)`: callback la schimbarea opțiunii
- Returnează `[setVal, getVal, unmount]`: funcții pentru setarea valorii, obținerea valorii și curățarea la dezmontare
