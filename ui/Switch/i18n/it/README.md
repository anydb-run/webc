# Attivare o disattivare un'impostazione

È possibile attivare o disattivare l'impostazione cliccando sul testo, cliccando sull'interruttore o premendo la barra spaziatrice dopo aver messo a fuoco l'elemento. L'interruttore utilizza una casella di controllo nativa e supporta l'invio del modulo, il ripristino e l'utilizzo da tastiera.

```js
const [input, init, unmount] = Switch(dom, true, showAvatar)
init('Avatar esistente')
```

- `Switch(dom, checked, onChange)` è disattivato per impostazione predefinita. Quando l'utente lo attiva o disattiva, viene chiamata la funzione facoltativa `onChange(checked)`, alla quale viene passato un valore booleano.
- `init(text)` imposta l'etichetta visibile e il nome per gli screen reader. Può essere richiamata quando si cambia lingua; lo stato dell'interruttore rimane invariato.
- Utilizzare `input.checked` per leggere o impostare lo stato. L'assegnazione tramite codice non attiva il callback. Impostando `input.disabled = true` è possibile disabilitare temporaneamente l'interruttore.
- Chiamare `unmount()` per rimuovere il nodo e i listener degli eventi.
