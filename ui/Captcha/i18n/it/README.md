# Captcha binario di selezione per clic a più round

Componente di captcha di selezione per clic basato su un protocollo a frame binari senza dipendenze, con supporto per il cambio di lingua in tempo reale e la configurazione degli indirizzi delle interfacce di generazione e verifica; la convalida dei clic è interamente delegata al backend.

- Montaggio: `Captcha(dom, create_url, verify_url, browser_id, fetch_bin, onPass?)` restituisce una funzione di smontaggio
- Popup: `captchaOpen(create_url, verify_url, browser_id, fetch_bin, pop_dom?)` esegue la verifica in un popup in stile vetro e riconsegna il token di accesso binario `Uint8Array` restituito dal backend
- Il modulo di decodifica del protocollo si trova nella directory `js/`, restituisce un array di posizioni e non effettua alcuna allocazione dinamica di oggetti

## Parametri

- `dom`: nodo del contenitore di montaggio
- `create_url`: indirizzo dell'interfaccia `GET` per il recupero del frame di sfida binario (obbligatorio)
- `verify_url`: indirizzo dell'interfaccia `POST` per l'invio delle coordinate di clic binarie (obbligatorio)
- `browser_id`: identificativo di associazione del browser `string | Uint8Array` (obbligatorio, nessuna generazione predefinita)
- `fetch_bin`: client per richieste binarie (obbligatorio), con firma `(url, method, body, browser_id) => Promise<[status, Uint8Array]>`
- `onPass`: callback di successo della verifica, che riceve il token di accesso `Uint8Array` restituito dal backend
