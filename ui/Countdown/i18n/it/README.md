# Countdown ad anello

Un arco nero si accorcia nel tempo, mentre al centro viene visualizzato il numero di secondi rimanenti. Può essere posizionato accanto al testo di un pulsante o utilizzato in modo indipendente.

```js
const [init, unmount] = Countdown(button, (remaining) => {
  button.disabled = remaining > 0
})
init(60)
```

- `Countdown(dom, onTick?)` restituisce una funzione di avvio e una di rimozione. Al momento dell'avvio, la callback viene eseguita immediatamente; successivamente, l'aggiornamento avviene una volta al secondo. Al termine, la callback viene chiamata con `0` e l'anello viene nascosto.
- `init(seconds, end?)` accetta il numero totale di secondi e un timestamp opzionale di scadenza (in millisecondi). Se la scadenza non viene specificata, il conto alla rovescia parte dal momento corrente. Per riprendere un conto alla rovescia esistente, fornire il numero originale di secondi e la scadenza; l'arco manterrà il progresso attuale.
- Una nuova chiamata a `init` sostituisce il conto alla rovescia precedente. `init(0)` lo termina immediatamente, mentre `unmount()` interrompe il timer e rimuove l'anello.
