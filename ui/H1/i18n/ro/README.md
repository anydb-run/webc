# Antet centrat cu titlu în gradient și efect de presare

Combinație de titlu principal și subtitlu centrate, pentru partea superioară a paginii, care realizează o textură clară de tip gravură prin `background-clip: text` și o umbră internă Crisp.

## Exemplu de utilizare

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Bibliotecă minimalistă de componente cross-platform')
```

## Parametri și valori returnate

- `dom`: nodul gazdă de montare
- `title`: textul titlului principal
- `brief`: textul subtitlului
- Returnează `[setTitle, setBrief, unmount]`: funcții pentru actualizarea titlului, actualizarea descrierii și curățarea la demontare
