# Antet centrat cu titlu în gradient și efect de presare

Combinație de titlu principal și subtitlu centrate, pentru partea superioară a paginii, care realizează o textură clară de tip gravură prin `background-clip: text` și o umbră internă Crisp.

## Puncte cheie de integrare

După montare, apelați `init(title, brief?)` pentru a configura sincronizat titlul și subtitlul. Dacă al doilea parametru este omis, subtitlul este șters. La schimbarea limbii, nodul original este păstrat; la distrugerea paginii, se apela `unmount()`.

## Exemplu de utilizare

```js
const [init, unmount] = H1(host)
init('WebC', 'Bibliotecă minimalistă de componente multiplatformă')
```

## Parametri și valori returnate

- `dom`: nodul gazdă de montare
- `title`: textul titlului principal
- `brief`: textul subtitlului
- Returnează `[init, unmount]`, utilizat pentru a actualiza conținutul și a dezinstala componenta
