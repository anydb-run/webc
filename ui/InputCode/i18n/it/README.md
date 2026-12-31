# Inserimento del codice di verifica e conto alla rovescia per il reinvio

Eseguire `webc add InputCode`. Un componente monta due campi di input per l'account e il codice di verifica, impostando due righe di testo in una sola volta.

```js
const [[email, code], init, unmount] = InputCode(form, sendCode)
init('Email', 'Codice di verifica', 'Inserisci il codice di verifica ricevuto via email')
code.required = true
```

- `InputCode(dom, sendCode, type = 'email')` utilizza di default l'email; l'account è obbligatorio. In caso di formato errato, viene mostrato un avviso sotto il campo dell'account e l'invio viene interrotto. Per i moduli SMS, passare `'tel'` e chiamare successivamente `init('Numero di telefono', 'Codice di verifica', 'Inserisci il codice di verifica ricevuto via SMS')`.
- `init(account_label, code_label, hint?)` aggiorna in loco le etichette delle due righe e il suggerimento per il codice di verifica. Se il suggerimento viene omesso, quello precedente viene rimosso. Il cambio di lingua preserva i valori inseriti, il focus e il conto alla rovescia.
- `sendCode(account, signal)` accetta una stringa di email o numero di telefono senza spazi iniziali o finali e un `AbortSignal`. Può restituire direttamente i secondi di attesa oppure un `Promise<number>`. L'esempio restituisce di default `60`, ovvero consente il reinvio dopo 60 secondi. In produzione, fare riferimento ai secondi restituiti dal server.
- Solo i numeri positivi avviano il conto alla rovescia. Restituire `0` indica che il codice non è stato inviato; in caso di errore, il pulsante mostra un messaggio di riprova. Durante l'invio, il pulsante mostra l'animazione [Load](https://webc.site/zh/ui/Load); al successo, mostra «Inviato» e un [conto alla rovescia circolare](https://webc.site/zh/ui/Countdown). Passando il mouse, toccando o focalizzando con la tastiera, è possibile visualizzare il suggerimento per il reinvio. Durante l'invio e il conto alla rovescia, non è possibile inviare nuovamente. La rimozione del componente interrompe la richiesta di invio.
- Al successo dell'invio, il focus viene spostato sul campo di input del codice di verifica. `code.value` è una stringa che conserva gli zeri iniziali. Al cambio di account o al successo dell'invio, il vecchio codice di verifica e il relativo messaggio di errore vengono cancellati. Tornando all'account precedente, il tempo rimanente viene ripristinato.
- `unmount()` rimuove le due righe, annulla la richiesta e pulisce il codice di verifica, il timer e i listener.

## Il modulo dispone già di un campo di input per l'account

Nell'esempio, `initSender` è la funzione `init` esportata da questo componente.

```js
const mount = initSender(sendCode),
  [code, init, unmount] = mount(form, account)
init('Codice di verifica', 'Inserisci il codice di verifica ricevuto via email')
```

`account` è un campo di input nativo preesistente, gestito dal modulo. Riutilizzando lo stesso `mount` è possibile preservare il conto alla rovescia tra moduli diversi. Per l'accesso tramite SMS, la registrazione e il ripristino della password, creare separatamente i relativi sender, ognuno con un proprio conto alla rovescia indipendente.

Per combinare con [InputPhone](https://webc.site/zh/ui/InputPhone), utilizzare `mount(form, phone.input, phone.number)`. Il terzo parametro, opzionale, è una funzione che restituisce la stringa dell'account; l'invio, il controllo delle modifiche all'account e il conto alla rovescia utilizzano il numero completo restituito da tale funzione.
