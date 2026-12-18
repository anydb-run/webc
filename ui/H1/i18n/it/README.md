# Intestazione a gradiente con effetto impresso centrata

Combinazione di titolo principale e sottotitolo centrati nella parte superiore della pagina, che tramite `background-clip: text` e l'ombra interna Crisp ottiene una nitida texture incisa.

## Esempio d'uso

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Libreria di componenti minimalista cross-platform')
```

## Parametri e valore restituito

- `dom`: nodo host di montaggio
- `title`: testo del titolo principale
- `brief`: testo del sottotitolo
- Restituisce `[setTitle, setBrief, unmount]`: funzioni di aggiornamento del titolo, aggiornamento della descrizione e pulizia allo smontaggio
