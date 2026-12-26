# Captcha di volo Nebula

Osservate la legenda dinamica arancione sulla scheda a fondo bianco, trascinate il jet sottostante per puntare su un UFO con lo stesso motivo e tenete premuto per sparare. Colpire ininterrottamente lo stesso UFO per 300 ms riduce la barra vita di una sezione. Al rilascio, allo spostamento o al cambio di bersaglio, la quota non ancora decurtata viene ripristinata. Al secondo danno, l'UFO scambia casualmente posizione con uno dei quattro restanti. Seguite il bordo luminoso per ripuntare sul motivo originale: completate le quattro sezioni per distruggerlo. Ogni turno dura 25 secondi. La barra del conto alla rovescia passa da verde a giallo; negli ultimi 5 secondi diventa rossa con un lieve lampeggio. Se si distrugge il bersaglio sbagliato, se la verifica non viene superata o se il tempo è scaduto, la scheda a fondo bianco mostra «Verifica non riuscita». È necessario cliccare «Tocca qui per una nuova partita» per richiedere una nuova domanda.

- Su dispositivi touch è possibile puntare e sparare simultaneamente con due dita. Su desktop, trascinate il jet con il mouse e tenete premuto F o il pulsante di fuoco per sparare.
- Se la richiesta della domanda, la decodifica della legenda o l'attesa dell'invio supera gli 8 secondi, l'operazione corrente viene interrotta; è necessario cliccare «Riprova» per richiedere una nuova domanda. Le operazioni già inviate non vengono riinviagate automaticamente.
- In caso di perdita del focus, il campionamento e il rendering vengono sospesi. In attesa di attivazione della finestra viene mostrato un pulsante di avvio; al ritorno del focus si riprende automaticamente. Il conto alla rovescia prosegue: se il tempo è già scaduto, al rientro nella pagina si resta ancora sulla schermata di riprova.
- La freccia arancione indica la legenda SVG bidimensionale. I motivi di particelle tridimensionali all'interno degli UFO ruotano di un giro completo attorno all'asse verticale, a partire da un angolo casuale, in ciclo continuo. Il gioco viene renderizzato tramite [Captcha3d](../Captcha3d); il cambio di lingua conserva la domanda corrente, la posizione della mira e il progresso.

## Integrazione

```js
const [mount, open] = init(load, submit)
const unmount = mount(dom, onDone)
const passed = await open(signal)
```

- `load(signal)` restituisce `[id, hint, field]`. L'identificativo della domanda è di 16 byte, la legenda è un Blob SVG e i dati di gioco sono un Uint8Array.
- `submit(id, commands, trace, signal)` restituisce `[PASS]` o `[RETRY]`. Le risposte di errore non includono una nuova domanda. Le eccezioni di rete vengono propagate direttamente.
- `commands`: un byte ogni 50 millisecondi. La traccia è `[tipo input, durata ms, punti di campionamento]`, dove ogni punto include i millisecondi dalla submission, le coordinate X/Y relative alla tela e un flag di interruzione. I pointer a livello di pagina vengono registrati solo durante l'attività della domanda corrente, con un massimo di 63 punti. In assenza di eventi di movimento la lista dei punti è vuota.
- Chiamare `unmount()` per eliminare gli listener, le animazioni, l'indirizzo della legenda e le richieste incomplete. La chiusura della finestra modale restituisce false; in caso di successo restituisce true.

La demo locale invoca Wasm in un Worker, ideale per provare l'interazione. Per la verifica lato server, usare [Captcha.api](../Captcha.api).
