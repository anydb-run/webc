# Intestazione a gradiente con effetto impresso centrata

Combinazione di titolo principale e sottotitolo centrati nella parte superiore della pagina, che tramite `background-clip: text` e l'ombra interna Crisp ottiene una nitida texture incisa.

## Punti chiave per l'integrazione

Dopo il montaggio, chiamare `init(title, brief?)` per impostare in modo sincrono il titolo e il sottotitolo. Omettendo il secondo parametro, il sottotitolo viene svuotato. Durante il cambio di lingua, il nodo originale viene mantenuto; alla distruzione della pagina, chiamare `unmount()`.

## Esempio d'uso

```js
const [init, unmount] = H1(host)
init('WebC', 'Biblioteca di componenti cross-platform minimal')
```

## Parametri e valore restituito

- `dom`: nodo host di montaggio
- `title`: testo del titolo principale
- `brief`: testo del sottotitolo
- Restituisce `[init, unmount]`, utilizzato per aggiornare il contenuto e smontare il componente
