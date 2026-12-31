# @webc.site/3d

Strumento da riga di comando per compressione WGSL, loader Rspack e benchmark di validazione WebGPU, destinato agli asset 3D WebC. Dipendenze runtime pari a zero; il browser non richiede decodifica.

Anteprima componente e costruzione del sito condividono la stessa logica di compressione degli shader. L'accesso all'anteprima viene generato in memoria, senza scrivere script temporanei. Lo script utilizza il compressore tramite l'esportazione predefinita `import pack from '@webc.site/3d'`.

## Installazione e compressione automatica

Installato come dipendenza di sviluppo opzionale:

```sh
bun i -D @webc.site/3d
```

Una volta installato `@webc.site/3d` nel progetto, `@webc.site/rsbuild` utilizza automaticamente `@webc.site/3d/loader.js` per comprimere tutti i file `*.wgsl.js` durante la build di produzione; i siti che non hanno installato il pacchetto non sono affatto interessati.

## Riga di comando

- `webc-3d mesh <cartelle risorse...>`: verifica gli indici generati, i confini dei segmenti e la compatibilità con Safari, senza dover aprire il browser
- `webc-3d pack <shader.wgsl.js> [-o <out>]`: comprime lo shader ed esporta le dimensioni in formato raw / gzip / Brotli e i rapporti di compressione
- `webc-3d check <shader.wgsl.js...>`: seleziona il browser con `--browser chrome|webkit|safari|both|all` (predefinito `chrome`, `both` indica `chrome` headless e `webkit` offscreen), compila simultaneamente la versione espansa e quella compressa; in presenza di errori o avvisi esce con stato non zero
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]`: legge `bench.js` dalla directory di asset e misura le dimensioni dello shader, il tempo di inizializzazione, il tempo CPU e WebGPU
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]`: esporta gli screenshot per ciascuna fase secondo `bench.js`; se è specificato `--diff`, produce le statistiche di errore a livello di pixel
- `webc-3d preview <assetDir> [-p 3200]`: avvia un servizio di anteprima in tempo reale con alternanza dello sfondo chiaro/scuro e visualizzazione del frame rate
- `webc-3d audit <target>`: verifica la directory di build o l'URL; predefinito `chrome` headless, disponibile `--browser webkit` per WebKit offscreen su macOS, `--browser both` per dual-engine headless; `--paths` per specificare le pagine, `--viewports` per le viewport, `--wait` per i millisecondi di attesa post-ready; la homepage con titoli stereoscopici verifica il contrasto dei glifi al termine del tracciamento (la modalità URL non coglie gli errori nella fase iniziale del caricamento)
- `webc-3d verify ui/Captcha3d -o /tmp/captcha-check` verifica direttamente il componente, saltando la build del sito e l'audit delle pagine. Per visualizzare l'animazione separatamente, è possibile eseguire `webc-3d preview ui/Captcha3d`, cliccando sullo schermo per riprodurla di nuovo. Il `bench.js` del componente consente di specificare l'altezza tramite `cssHeight` e di generare byte di esempio tramite `fixture()` in Bun; `poseMake(data)` nel browser riceve tale esempio.
- `webc-3d verify <directory di build> <directory di asset...> -o <directory di output>`: verifica pre-consegna di mesh, shader, benchmark, keyframe e pagine reali; nello stesso giro riusa una singola istanza di browser headless o una finestra di automazione Safari, rilasciandola al termine, in caso di errore o su segnale di interruzione; predefinito `both` (dual-engine headless: `chrome` + `webkit` offscreen), avvia una vera finestra Safari solo con esplicito `--browser safari` o `all`; supporta `WEBC_SAFARI_DRIVER=mcp` per il driver MCP di sistema e `WEBC_SAFARI_DRIVER=tp` per la verifica autonoma della tech preview; in caso di fallimento restituisce stato non zero
- il sorgente del driver `webkit` offscreen si trova in `native/webkit/`; al primo avvio viene compilato automaticamente con `zig cc` (fallback `/usr/bin/clang`) e memorizzato nella cache `.cache/webkit-runner`
- Quando l'automazione di Safari non è autorizzata, lo strumento tenta solo l'autorizzazione non interattiva; restituisce un errore in caso di privilegi insufficienti o richiesta di password

## Vincoli dello shader

- Utilizzare solo identificatori in inglese, costanti a virgola mobile decimale e commenti di riga; i commenti a blocco determinano il fallimento della compressione
- Preservare i nomi dei punti di ingresso (`vertex`, `fragment`, `flatVertex`, `flatFragment`, `compute`), i nomi delle proprietà e le componenti dei vettori
- Dopo aver modificato le regole di compressione, verificare la compilazione e l'equivalenza visiva con `webc-3d check` e `webc-3d shot --diff`
