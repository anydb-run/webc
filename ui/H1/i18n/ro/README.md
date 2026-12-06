# Antet centrat cu gradient metalic

Combinație de titlu principal și subtitlu centrate, destinată părții superioare a paginii, cu un gradient metalic subtil și o prezentare a descrierii cu greutate redusă a fontului.

## Exemplu de utilizare

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Bibliotecă minimalistă de componente cross-platform')
```

## Parametri și valori returnate

- `dom`: nodul gazdă de montare
- `title`: textul titlului principal
- `brief`: textul subtitlului
- Returnează `[setTitle, setBrief, unmount]`: funcții pentru actualizarea titlului, actualizarea descrierii și curățarea la demontare
