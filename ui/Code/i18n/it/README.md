# Contenitore per la visualizzazione di codice in tonalità chiare e copia con un clic

Blocchi di codice e riquadri per comandi su una riga con un sottile effetto vetro sfumato, dotati di un'icona `Copy` integrata per la copia.

## Punti chiave per l'integrazione

Quando si mostra solo un blocco di testo, utilizzare `Code(dom, text)`. L'indicatore di lingua e la modalità inline possono essere omessi. Quando il comando cambia, chiamare direttamente `setText(next)`; il pulsante di copia leggerà il contenuto aggiornato. Per rimuovere un blocco di codice, chiamare `unmount()` per eliminare anche l'interazione di copia.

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
- Se è già presente un nodo di codice, utilizzare l'esportazione nominata `codeCopy(root, code)` per aggiungere un pulsante di copia al contenitore. La funzione di pulizia restituita dal callback consente di rimuovere il pulsante mantenendo il codice originale.
