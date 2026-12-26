# Livello di sovrapposizione per le annotazioni dimensionali in disegno tecnico

Livello vettoriale di sovrapposizione che, in abbinamento al piano di rendering WebGPU, mostra annotazioni numeriche in tempo reale. Resta nitido anche su display ad alta densità pixel, senza costi aggiuntivi di memoria video per texture né di shader; i nodi vengono automaticamente smontati al richiamo del righello.

```js
const [update, unmount] = Dim3d(
  host,
  [
    [40.6, -8.575, 13.85, 0],
    [-40, 37.8, 18, 0, 'Ø ']
  ],
  { span: 128, font_size: 3.1, ink: [0.086, 0.314, 0.761] }
)

update([1, 1], rect.width / 64, 1)
unmount()
```

- `Dim3d(host, spec_li, opt?)`: `host` è il contenitore che ospita il livello di sovrapposizione; `spec_li` è un array di tuple di annotazione `[x, y, value_units, align, prefix]`, dove `align` assume `0` (allineamento a sinistra), `1` (centratura) o `2` (allineamento a destra); `prefix` è facoltativo (es. il simbolo di diametro `Ø `).
- Opzioni `opt`: `span` (lunghezza del lato del viewbox, default `128`), `font_size` (dimensione carattere in unità utente SVG, default `3.25`), `ink` (array RGB normalizzato), `flip_y` (inversione dell'asse Y per allinearsi alla convenzione WebGPU verso l'alto come positivo, default `true`), `count` (conteggio progressivo con rotolamento, default `true`), `slide` (offset di scorrimento, default `1.6`), `decimals` (numero di cifre decimali, default `2`).
- `update(prog_li, unit?, alpha?)`: aggiorna numeri e posizioni in base al progresso `0..1` di ciascun elemento e al fattore di scala in tempo reale; quando il progresso si avvicina a `1`, il valore viene automaticamente agganciato al valore finale esatto; in assenza di variazioni, la scrittura nel DOM viene saltata; restituisce se nel frame corrente si sia verificato un aggiornamento.
- Condizioni ai limiti: nessun suffisso di unità viene visualizzato; si utilizzano cifre a larghezza fissa per evitare il tremolio durante il conteggio; quando l'opacità di tutte le annotazioni non supera `0.002`, il nodo `<svg>` viene rimosso automaticamente; `unmount()` è chiamabile in modo idempotente.
