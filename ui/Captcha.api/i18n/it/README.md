---
publish: false
---

# Interfaccia binaria per il CAPTCHA di volo

Eseguire `bun run captcha` nella directory radice di WebC per avviare il servizio locale Bun. La demo condivide lo stesso Wasm con il server.

```js
const [mount, open] = captcha('/captcha')
const drop = mount(dom, onDone)
```

- Per ottenere la domanda si effettua un POST a `/captcha`. La risposta comprende, in sequenza, 16 byte per l'ID della domanda, 2 byte per la lunghezza SVG, il contenuto SVG e 4333 byte di dati di gioco. I dati di gioco sono composti da 8 byte di seed di movimento, 5 byte di orientamento iniziale e 4320 byte di dati particellari intrecciati. Ogni UFO dispone di 288 particelle, ciascuna codificata con tre byte per posizione tridimensionale e luminosità. Il server rielabora in replay la crociera, l'impatto continuo e la transizione dimensionale in base al seed archiviato nel ticket; il client non è tenuto a inviare posizioni né eventi di teletrasporto.
- La verifica viene inviata a `/captcha/verify` con l'ID della domanda, 2 byte per l'operando, 4 byte per il descrittore di traiettoria, le operazioni per-frame e la traiettoria. Il passo è fisso a 20 step al secondo, con un massimo di 500 step e 63 punti di traiettoria. L'intestazione di 22 byte, unita a operazioni e traiettoria, porta il pacchetto a un massimo di 837 byte. Il client invia un corpo binario non compresso e deve includere `Content-Length`. Il bit più significativo di ogni operazione indica lo sparo; i restanti 7 bit codificano la posizione della slitta.
- Gli interi multibyte sono in little-endian; il tipo di messaggio è `application/octet-stream`. Se è supportato gzip, la risposta viene compressa. In esito positivo si restituisce 204, in esito negativo 422; in entrambi i casi non è presente alcun corpo di risposta. Il client riottiene la domanda solo dopo il clic su Riprova. Ogni ticket viene verificato una sola volta.
- Il servizio Bun imposta `maxRequestBodySize` a 837. La rotta di verifica rifiuta le richieste prive di lunghezza (411), le richieste troppo lunghe (413) e le richieste con content-encoding (415). Il modulo Wasm verifica il numero di step, la durata e la lunghezza totale prima del replay.
- Il server può leggere `{ id, commands, trace, passed }` tramite la callback opzionale `onTrace`. La demo salva i ticket all'interno del processo, senza integrarli nelle sessioni applicative.
