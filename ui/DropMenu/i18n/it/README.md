# Menu a tendina per le operazioni

Espandi le operazioni con il pulsante a triangolo. Il menu viene visualizzato in cima alla finestra del browser e può essere inserito in un popup o in un elenco scorrevole. Si richiude automaticamente al clic all'esterno del menu o durante lo scorrimento dell'elenco.

```js
const [init, unmount] = DropMenu(dom, [[rename], [duplicate]], 'BtnC')
init('Altre operazioni', ['Rinomina', 'Crea copia'])
```

- `DropMenu` è adatto alle operazioni testuali. Per un singolo elemento, icona e testo sono centrati insieme. Per i menu con più elementi, la larghezza è determinata dalla riga più lunga; il testo è allineato a sinistra.
- Ogni voce del menu è `[callback, nomeClasseIcona?]`. Se si passa un nome di classe, l'icona può essere impostata con `.nomeClasse > .Ico`.
- Il terzo parametro è il nome della classe di stile per il pulsante di attivazione. `DropMenu` usa di default `BtnIco`.
- Nella callback `$i18n`, chiama `init(nomeMenu, elencoTestiVoci)` per cambiare lingua. Il pulsante e il menu condividono lo stesso nome di accessibilità; al passaggio del mouse non viene mostrato alcun tooltip.
- Usa i tasti freccia su e giù per aprire il menu o spostare il focus; premi Invio per eseguire e Esc per richiudere e tornare al pulsante di attivazione.
- Chiama `unmount()` per rimuovere il componente e i listener.

## Punti chiave per l'integrazione

Fornisci prima le callback di clic per ciascuna voce, quindi imposta i nomi del pulsante e delle voci del menu nello stesso ordine con `init(trigger, label_li)`. Se cambi solo la lingua, basta reimpostare le etichette. Allo smontaggio, chiama `unmount()`.

## Parametri ed esportazioni

- L'esportazione predefinita `DropMenu(dom, item_li, cls = 'BtnIco')` restituisce `[init, unmount]`. Ogni voce è `[pick, iconClass?]` e `cls` è il nome della classe di stile del pulsante di attivazione.
- L'esportazione nominata `dropMount(dom, item_li, cls, panel_cls = '', fit, nextRow)` restituisce `[init, buttons, unmount]`. `panel_cls` aggiunge una classe al pannello, `fit(menu, width, height)` regola il layout del livello fluttuante e `nextRow(buttons, index, delta)` gestisce lo spostamento con i tasti direzionali in una griglia a più righe.
- `dropBind(dom, item_li, cls, panel_cls, onPick?, fit?, nextRow?)` riceve un nodo di elemento di menu già creato e restituisce `[init, unmount]`. Dopo la selezione, il menu viene prima nascosto, quindi viene chiamato `onPick(index)`, mantenendo il reindirizzamento nativo del link. Per i menu con link esterni, è possibile utilizzare direttamente [LinkMenu](https://webc.site/zh/ui/LinkMenu).

Per il pannello delle icone si usa [DropGrid](https://webc.site/zh/ui/DropGrid), per la raccolta automatica dei pulsanti [DropBar](https://webc.site/zh/ui/DropBar) e, per evidenziare la voce corrente, [DropChoice](https://webc.site/zh/ui/DropChoice).
