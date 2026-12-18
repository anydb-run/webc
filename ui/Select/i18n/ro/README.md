# Selector derulant din sticlă lichidă

Un control derulant suspendat, personalizabil printr-o funcție pură, cu aspect de sticlă mată, care suportă actualizarea dinamică a textului opțiunilor în timpul execuției, comutarea prin tastele direcționale de pe tastatură și închiderea la clic în afara controlului.

## Exemplu de utilizare

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  [
    ['bun', 'bun'],
    ['npx', 'npx'],
    ['deno', 'deno']
  ],
  'bun',
  (val) => console.log(val)
)
```

## Parametri și valori returnate

- `dom`: nodul gazdă pentru montare
- `opt_li`: listă de tupluri de opțiuni `[[value, label, meta?], ...]`, unde `meta` este textul auxiliar estompat din dreapta, cum ar fi numărul de capitole, afișat cu cifre monospațiate
- `val`: valoarea selectată implicit
- Nodurile de opțiuni includ `data-val` (valoare), `.OptTxt` (text) și, opțional, `.OptMeta` (text auxiliar), facilitând rehidratarea pe baza DOM-ului după clonare
- `onChange(val)`: callback la schimbarea opțiunii
- Returnează `{ setVal, getVal, setOpts, unmount }`: funcții pentru setarea valorii, obținerea valorii, actualizarea dinamică a opțiunilor și curățarea la dezinstalare
