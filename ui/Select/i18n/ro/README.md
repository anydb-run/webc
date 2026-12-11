# Selector derulant din sticlă lichidă

Un control derulant suspendat, personalizabil printr-o funcție pură, cu aspect de sticlă mată, care suportă actualizarea dinamică a textului opțiunilor în timpul execuției, comutarea prin tastele direcționale de pe tastatură și închiderea la clic în afara controlului.

## Exemplu de utilizare

```js
const { setVal, getVal, setOpts, unmount } = Select(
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
- Returnează `{ setVal, getVal, setOpts, unmount }`: funcții pentru setarea valorii, obținerea valorii, actualizarea dinamică a opțiunilor și curățarea la dezinstalare
