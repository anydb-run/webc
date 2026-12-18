# Contenitore per la visualizzazione di codice in tonalità chiare e copia con un clic

Blocchi di codice e riquadri per comandi su una riga con un sottile effetto vetro sfumato, dotati di un'icona `Copy` integrata per la copia.

## Esempio di utilizzo

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Parametri e valori di ritorno

- `dom`: nodo host a cui montare il componente
- `text`: stringa di codice iniziale, successivamente aggiornata in loco tramite `setText(text)`
- `lang`: identificatore della lingua (opzionale)
- `inline`: attiva la modalità compatta per comandi su una riga, valore predefinito `false`
- Restituisce `[setText, unmount]`: funzione per aggiornare il contenuto e funzione di pulizia per la disinstallazione
