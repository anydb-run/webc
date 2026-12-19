# Selector derulant din sticlă lichidă

Un control derulant suspendat, personalizabil printr-o funcție pură, cu aspect de sticlă mată, care suportă actualizarea dinamică a textului opțiunilor în timpul execuției, comutarea prin tastele direcționale de pe tastatură și închiderea la clic în afara controlului.

## Puncte cheie de integrare

Folosiți `[value, label, meta?]` pentru a reprezenta o opțiune. După ce utilizatorul o selectează, se declanșează `onChange(value)`. Programul apelează `setVal(value)` pentru a actualiza implicit în mod silențios; dacă este necesară o notificare sincronă, transmiteți `setVal(value, true)`. `init(opt_li, val?)` actualizează sincron opțiunile și valoarea selectată; dacă valoarea este omisă, se păstrează selecția încă validă, altfel se selectează prima opțiune. La dezinstalare, apelați `unmount()`.

## Exemplu de utilizare

```js
const { init, setVal, getVal, unmount } = Select(host, onChange)
init([
  ['bun', 'bun'],
  ['npx', 'npx'],
  ['deno', 'deno']
], 'bun')
```

## Parametri și valori returnate

- `dom`: nodul gazdă pentru montare
- `opt_li`: listă de tupluri de opțiuni `[[value, label, meta?], ...]`, unde `meta` este textul auxiliar estompat din dreapta, cum ar fi numărul de capitole, afișat cu cifre monospațiate
- `val`: valoarea selectată implicit
- Nodurile de opțiuni includ `data-val` (valoare), `.OptTxt` (text) și, opțional, `.OptMeta` (text auxiliar), facilitând rehidratarea pe baza DOM-ului după clonare
- `onChange(val)`: callback la schimbarea opțiunii
- `Select(dom, onChange?)` returnează `{ init, setVal, getVal, unmount }`. `getVal()` citește valoarea curentă, iar `init` nu declanșează `onChange`.
