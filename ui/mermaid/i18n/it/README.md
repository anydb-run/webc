# Convertire i diagrammi di flusso Mermaid in SVG

Nell'area demo è possibile passare a ramificazione della cache, riprova in caso di errore o raggruppamento dei servizi; basta modificare il codice sorgente per l'anteprima. Ogni esempio conserva le modifiche in modo indipendente; cliccando su «Ripristina esempio» si azzera solo l'esempio corrente.

Sia il browser che il server possono generare direttamente i diagrammi di flusso, senza bisogno di accedere agli elementi della pagina. Il componente Markdown `Md` carica il renderer solo quando incontra un blocco di codice `mermaid`.

```js
const svg = mermaid(`flowchart TD
  subgraph api["Strato di accesso"]
    direction LR
    A["Gateway<br>9000"] --> B["Servizio"]
  end
  B ==>|Scrittura| C[("Archiviazione")]`)
```

- `mermaid(src)` restituisce in modo sincrono la stringa SVG. Se il tipo di diagramma non è supportato o non sono presenti nodi, restituisce una stringa vuota e `Md` mantiene il blocco di codice originale.
- `isFlowchart(src)` verifica solo la presenza di una dichiarazione `flowchart` o `graph`; se importato separatamente, non carica il layout né il codice di rendering.
- Per leggere le coordinate dei nodi, è possibile chiamare in sequenza `parseFlow(src)`, `layoutGraph(parsed)` e `renderSvg(layout)`. In caso di errore di analisi, `parseFlow` restituisce `null`.

## Layout

- Sono supportate le direzioni `TD`, `TB`, `BT`, `LR` e `RL`. Per i raggruppamenti annidati è possibile specificare la direzione separatamente tramite `direction`.
- Il titolo del raggruppamento si trova sopra il bordo, con la linea corta a sinistra allineata al bordo. Le connessioni tra strati aggirano il lato esterno dello strato intermedio. Su schermi stretti è possibile scorrere orizzontalmente all'interno del diagramma `Md`.
- Gli spazi su entrambi i lati della connessione sono opzionali, ad esempio `A-->B`. Usare `A & B --> C` per unire i rami e `A -.->|Riprova| A` per disegnare un self-loop.
- I nodi possono essere interrotti su più righe con `<br>`, `\n` o un a capo tra virgolette. La prima riga visualizza il nome, le righe successive la descrizione in un carattere più piccolo.
- Sono supportati nodi rettangolari, rettangoli arrotondati, capsule, cilindri, rombi, cerchi e sottoprocedure, oltre a linee continue, tratteggiate, spesse e frecce bidirezionali.

I nodi possono anche essere scritti come `A@{ shape: cyl, label: "数据库" }`. Le forme non supportate mostrano l'etichetta in un rettangolo. Le connessioni possono includere un numero di sequenza; al momento non sono gestite né animazioni né curve personalizzate.

## Estensioni e verifiche

- Quando si aggiunge una sintassi per i nodi, registrare i caratteri di apertura/chiusura e il nome della forma nella tabella delle forme di `node.js`. I caratteri di apertura più lunghi vanno dichiarati prima di quelli più corti, ad esempio far corrispondere `[[` prima di `[`.
- `scan.js` individua i confini di istruzioni, attributi ed etichette. Virgole, punto e virgola e a capo contenuti tra virgolette vengono conservati; le parentesi nei valori degli attributi possono essere annidate. Lo stile viene verificato separatamente da `style.js`.
- `rank.js` attraversa i nodi con uno stack esplicito e rimuove gli archi di ritorno e gli archi duplicati solo durante il calcolo dei livelli. `route.js` assegna le porte in base alle connessioni originali; le curve vengono campionate solo quando il diagramma contiene etichette sulle connessioni.
- Dopo aver modificato sintassi o layout, eseguire `bun test test/mermaid.test.js test/dist.test.js` per verificare struttura del grafo, coordinate e dimensione dei moduli caricati on demand. Usare la demo a pagina intera per riesaminare rami, self-loop e gruppi.

## Colori

Il raggruppamento più esterno e le etichette delle connessioni sono trasparenti; i raggruppamenti annidati hanno sfondo grigio chiaro, i nodi sfondo bianco. Le connessioni si interrompono in corrispondenza del bordo delle etichette per non attraversare il testo. Per impostazione predefinita non vengono utilizzate ombre.

- `--mmd-border` controlla in modo unificato i bordi dei raggruppamenti e dei nodi.
- `--mmd-accent` controlla la linea corta del titolo, le linee spesse e le relative etichette; per impostazione predefinita eredita il colore principale del sito `--c-main`. `--mmd-line` controlla le connessioni ordinarie.
- `--mmd-fg` e `--mmd-sub` controllano rispettivamente il testo principale e quello descrittivo. Le etichette delle connessioni utilizzano un carattere semigrassetto; il bordo ha lo stesso colore del testo e lo spessore della linea è impostato in base allo spessore del tratto. Le etichette delle linee spesse usano il colore principale, quelle delle linee ordinarie usano il colore del testo descrittivo.
- `--mmd-group` controlla lo sfondo dei raggruppamenti annidati, `--mmd-card` controlla lo sfondo dei nodi. `--mmd-node` può sovrascrivere lo sfondo dei nodi.
- Le impostazioni cromatiche dei nodi specificate nel diagramma tramite `style` o `classDef` hanno la precedenza sullo stile predefinito.
