# Campo di input a etichetta fluttuante in vetro liquido

Campo di input con etichetta fluttuante realizzato interamente in CSS. Quando non è presente alcun input, l'etichetta è centrata e funge da segnaposto; al focus o in presenza di contenuto, si rimpicciolisce fluidamente e si sposta in alto come etichetta superiore. Esporta inoltre una funzione di montaggio leggera che, durante il cambio di lingua, aggiorna sul posto l'etichetta e il suggerimento senza perdere il contenuto inserito né il focus.

## Esempio di utilizzo

```js
const [in_email, setEmail, un_email] = Input(form, '', 'email'),
  [in_pass, setPass, un_pass] = Input(form, '', 'password'),
  [in_url, setUrl, un_url] = Input(form, DEFAULT_URL, 'url', 'Sm Mono'),
  un_t = $i18n((email, pass, pass_hint, verify_url) => {
    setEmail(email)
    setPass(pass, pass_hint(8))
    setUrl(verify_url)
  })
```

Anche in una pagina HTML statica è possibile scrivere direttamente la seguente struttura per riutilizzare gli stili CSS puri:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span>Email</span>
</label>
```

## Interfaccia e parametri

- `Input(dom, val = '', type = 'text', cls = '')`: monta un `<label class="Input">` su `dom` e restituisce `[ipt, set, unmount]`
- `ipt`: elemento `<input>` nativo; è possibile leggere o scrivere direttamente `.value` oppure impostare `.disabled = true`
- `set(label, hint?)`: aggiorna sul posto il testo dell'etichetta fluttuante; se viene fornito `hint`, aggiorna anche il suggerimento secondario al focus (se non viene fornito o è un valore vuoto, mantiene automaticamente `' '` per attivare il cambio di stato CSS)
- `unmount()`: smonta il nodo ed esegue la pulizia

## Classi di stile e descrizione degli stati

- `.Input`: campo di input a etichetta fluttuante in vetro liquido con altezza predefinita di `52px`, compatibile con il posizionamento logico RTL e con l'alone di focus al passaggio del mouse
- `.Input.Sm`: versione compatta con altezza di `42px` e angoli arrotondati di `10px`, adatta a barre degli strumenti e righe composte di moduli
- `.Input.Mono`: il contenuto inserito passa al font monospazio `--font-mono`, mentre l'etichetta mantiene il font sans-serif standard
- `.Input.Err`: stato di validazione errata; il bordo, l'alone di focus, il cursore e l'etichetta fluttuante passano tutti a un rosso di allerta
- `input:disabled`: applica automaticamente uno sfondo grigio semitrasparente e un cursore disabilitato per lo stato inattivo
