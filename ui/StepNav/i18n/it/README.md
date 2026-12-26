# Avanzare e tornare indietro all'interno dello stesso contenitore

Ogni volta che si apre la pagina successiva, si eliminano prima i nodi e i listener della pagina precedente. Al ritorno, si richiama la funzione specificata per ricostruire la pagina, senza memorizzare nella cache contenuti di moduli come password e codici di verifica.

```js
const nav = StepNav(dom),
  show = (index) => {
    const body = $div(),
      [header, un_li] = nav.open(body, index ? () => show(0) : undefined),
      { init } = header()
    init(index ? 'Dettagli' : 'Elenco', 'Torna all'elenco')
    if (!index) {
      const button = $btn('Btn')
      $txt(button, 'Visualizza dettagli')
      $add(body, button)
      un_li.push($on(button, 'tap', () => show(1)))
    }
  }

show(0)
```

- `nav.open(body, onBack?)` monta una nuova pagina e restituisce `[header, un_li]`. Aggiungere la funzione di pulizia della pagina corrente a `un_li`.
- Se è necessario un titolo, chiamare una volta `header()`. Usare `init(title, backLabel)` per aggiornare il testo, oppure inserire la barra delle schede in `head`. Chiamare `setBack(fn)` per modificare l'azione di ritorno; passare `undefined` per nascondere il pulsante di ritorno.
- `nav.back()` ha lo stesso effetto del clic sul pulsante di ritorno. Per uscire dal contenitore, chiamare `nav.unmount()`.
