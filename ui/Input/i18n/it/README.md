# Campo di input a etichetta fluttuante in vetro liquido

Campo di input con etichetta fluttuante realizzato interamente in CSS. Quando non è presente alcun input, l'etichetta è centrata e funge da segnaposto; al focus o in presenza di contenuto, si rimpicciolisce fluidamente e si sposta in alto come etichetta superiore. Esporta inoltre una funzione di montaggio leggera che, durante il cambio di lingua, aggiorna sul posto l'etichetta e il suggerimento senza perdere il contenuto inserito né il focus.

## Punti chiave per l'integrazione

Il montaggio richiede solo il contenitore. Di default viene generato un campo di testo vuoto. `init(label, hint?)` imposta in un'unica operazione l'etichetta flottante e il suggerimento a fuoco; il valore inserito, l'obbligatorietà e lo stato di disabilitazione vengono gestiti direttamente tramite l'input nativo. Prima di rimuovere il modulo, chiamare `unmount()`.

Per le password è possibile utilizzare [InputPassword](https://webc.site/zh/ui/InputPassword), mentre per i codici di verifica si può usare [InputCode](https://webc.site/zh/ui/InputCode). Sia il campo password sia il campo di verifica collegato a un account esistente restituiscono `[input, init, unmount]`.

## Esempio di utilizzo

```js
const [in_email, initEmail, un_email] = Input(form, '', 'email'),
  [in_pass, initPass, un_pass] = InputPassword(form),
  [in_url, initUrl, un_url] = Input(form, DEFAULT_URL, 'url', 'Sm Mono'),
  un_t = $i18n((email, pass, pass_hint, verify_url) => {
    initEmail(email)
    initPass(pass, pass_hint(8))
    initUrl(verify_url)
  })
```

Anche in una pagina HTML statica è possibile scrivere direttamente la seguente struttura per riutilizzare gli stili CSS puri:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span class="LgEllipsis">Email</span>
</label>
```

## Interfaccia e parametri

- `Input(dom, val = '', type = 'text', cls = '')`: monta un `<label class="Input">` in `dom` e restituisce `[ipt, init, unmount]`.
- `ipt`: elemento `<input>` nativo; è possibile leggere o scrivere direttamente `.value` oppure impostare `.disabled = true`
- `init(label, hint?)` aggiorna il testo in loco, conservando il contenuto inserito e il focus. Se il suggerimento viene omesso, quello precedente viene rimosso, mantenendo però lo spazio necessario per il cambio di stato CSS.
- `unmount()`: smonta il nodo ed esegue la pulizia

## Classi di stile e descrizione degli stati

- `.Input`: campo di input a etichetta fluttuante in vetro liquido con altezza predefinita di `52px`, compatibile con il posizionamento logico RTL e con l'alone di focus al passaggio del mouse
- `.Input.Sm`: versione compatta con altezza di `42px` e angoli arrotondati di `10px`, adatta a barre degli strumenti e righe composte di moduli
- `.Input.Mono`: il contenuto inserito passa al font monospazio `--font-mono`, mentre l'etichetta mantiene il font sans-serif standard
- `.Input.Err`: stato di validazione errata; il bordo, l'alone di focus, il cursore e l'etichetta fluttuante passano tutti a un rosso di allerta
- `input:disabled`: applica automaticamente uno sfondo grigio semitrasparente e un cursore disabilitato per lo stato inattivo

## Campi di input combinati

- `.InputStack` dispone i controlli del modulo in verticale, in modo che i messaggi di errore seguano immediatamente il relativo campo di input. È possibile modificare la spaziatura tramite `--input-gap`.
- `.InputRow` fa visualizzare il campo di input in linea con controlli come il selettore del prefisso internazionale e il pulsante del codice di verifica, occupando lo spazio rimanente.
- Da `Input/action.js` viene importato di default `inputAction`, da utilizzare insieme a [Btn](https://webc.site/zh/ui/Btn). `inputAction(dom, icon, value?, type?, cls?)` restituisce `{ input, init, row, button, unmount }`. Si passa la classe dell'icona del pulsante, quindi si impostano il nome per l'accessibilità e il comportamento al clic. Il commutatore per la visualizzazione della password e il selettore di data condividono questa stessa struttura.
- Aggiungendo `.InputGroup` alla riga combinata, i messaggi di errore vengono posizionati sotto l'intera riga. Il prefisso internazionale, il pulsante del codice di verifica e il commutatore per la visualizzazione della password rimangono nella loro posizione.

## Messaggi di errore

I messaggi di errore precedenti vengono nascosti durante l'inserimento. I contenuti già compilati vengono controllati per la correttezza del formato quando il campo perde il focus; i campi obbligatori vuoti mostrano un avviso al momento dell'invio o quando viene chiamato `reportValidity()`. Se più campi presentano errori contemporaneamente, il focus torna al primo campo errato. I messaggi sono associati al campo di input tramite `aria-errormessage`, mantenendo l'eventuale `aria-describedby` già presente.

```js
const [name, label, drop] = Input(form),
  check = () => {
    const message = name.value.includes('@') ? 'Il nome utente non può contenere @' : ''
    inputValidity(name, message, false)
  },
  unmount = $un([$on(name, 'input', check), drop])

label('Nome utente')
inputRequired(name)
```

- `inputRequired(input)` imposta il campo come obbligatorio. Per i campi di testo ordinari senza un formato personalizzato, viene inoltre bloccato il contenuto composto esclusivamente da spazi. Per le password, gli spazi inseriti dall'utente vengono conservati.
- `inputValidity(input, message, show?)` aggiorna immediatamente la validazione nativa e restituisce il messaggio attualmente visualizzato. Passare `false` durante l'inserimento per ritardare la visualizzazione; passare `true` in situazioni che richiedono un avviso immediato, come la selezione di un file errato. Al cambio di lingua, omettere il terzo parametro per mantenere lo stato di visualizzazione. Una stringa vuota cancella l'errore personalizzato, ma i controlli nativi per l'obbligatorietà e il formato continuano a essere applicati.
- `Input` associa automaticamente i messaggi di avviso. Per i controlli nativi indipendenti, dopo il montaggio è possibile chiamare `const unbind = inputFeedback(input)`, ad esempio per il selettore di file dell'avatar. Prima della rimozione, chiamare `unbind()`.
- Per i risultati determinati da più campi insieme, è possibile utilizzare `errorBox('EditError')` per creare un nodo di avviso a livello di modulo. Il modulo vi scriverà il testo in caso di fallimento, per poi svuotarlo al nuovo inserimento o al nuovo tentativo. Gli errori di rete e i fallimenti di salvataggio non modificano la validità nativa dei campi.
