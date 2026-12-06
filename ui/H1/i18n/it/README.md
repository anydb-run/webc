# Intestazione centrata con gradiente metallico

Combinazione di titolo principale e sottotitolo centrati per la parte superiore della pagina, con una raffinata sfumatura dalla texture metallica e un'introduzione in tipografia leggera.

## Esempio d'uso

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Libreria di componenti minimalista cross-platform')
```

## Parametri e valore restituito

- `dom`: nodo host di montaggio
- `title`: testo del titolo principale
- `brief`: testo del sottotitolo
- Restituisce `[setTitle, setBrief, unmount]`: funzioni di aggiornamento del titolo, aggiornamento della descrizione e pulizia allo smontaggio
