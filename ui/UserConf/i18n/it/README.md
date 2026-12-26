# Combinare le impostazioni dell'account secondo le necessità

Creare la pagina delle impostazioni con `init(load)` e aggiungere i campi con `push` nell'ordine di visualizzazione. Ogni istanza ha una configurazione indipendente: i campi non aggiunti non vengono mostrati. Per una configurazione minima è sufficiente un solo campo.

```js
const settings = init(load).push(nameField(rename))
```

All'apertura della pagina delle impostazioni viene inizialmente mostrato `Load`; una volta pronti i dati, viene visualizzata la panoramica. Il menu e la finestra di conferma di eliminazione vengono caricati solo all'apertura dell'elenco dei contatti; durante il caricamento viene mostrato `Load`. I componenti per l'inserimento del numero di telefono, il codice di verifica, la password o il ritaglio dell'immagine vengono caricati solo all'accesso alla pagina di modifica. Durante l'attesa è possibile tornare indietro; i risultati in ritardo non sovrascrivono la pagina corrente.

Nel demo, l'interruttore «Avatar esistente» serve a confrontare i due percorsi di caricamento e ritaglio. Se viene disattivato e poi riattivato, ripristina l'avatar salvato in precedenza. L'interruttore influisce solo sul demo; in fase di integrazione, lo stato di visualizzazione è determinato dall'indirizzo dell'avatar presente nei dati.

## Campi combinati

`push(...field_li)` restituisce la stessa funzione di montaggio, consentendo chiamate a catena. I campi aggiunti durante l'apertura della pagina mantengono le inserzioni esistenti e il conto alla rovescia del codice di verifica.

```js
const settings = init(load)
  .push(avatarField(upload), nameField(rename))
  .push(emailField(sendEmail, saveEmail, primaryEmail, removeEmail))
  .push(phoneField(sendPhone, savePhone, primaryPhone, removePhone))
  .push(passwordField(changePassword))

const off = initAuth(accountLi, switchAccount, signout, signoutAll, forget, settings)
```

`initAuth` è l'`init` di [Auth](https://webc.site/zh/ui/Auth). È anche possibile chiamare direttamente `const unmount = settings(dom, uid, onSaved, onBack)`. Se viene fornito `onBack`, nella pagina iniziale viene mostrato un pulsante di ritorno. Al termine del salvataggio, viene chiamata l'eventuale funzione `onSaved` per notificare all'esterno l'aggiornamento dell'elenco degli account. Al termine della pagina viene chiamato `unmount()`.

## Modalità di modifica

- In assenza di un avatar viene mostrato «Avatar»; toccando il testo o la matita si seleziona direttamente un'immagine. Se è già presente un avatar, toccando l'immagine o la matita si accede a [ImgCrop](https://webc.site/zh/ui/ImgCrop), dove è possibile ritagliare nuovamente l'immagine o cambiarla. L'avatar viene aggiornato solo dopo il salvataggio.
- Il nome utente viene modificato in loco con [InlineEdit](https://webc.site/zh/ui/InlineEdit). Premendo Invio si salva, mentre con Esc si annulla.
- La password e i recapiti vengono modificati in pagine separate. Al ritorno, i contenuti non inviati vengono scartati. Nella pagina iniziale delle impostazioni vengono mostrati solo l'email principale e il numero di telefono principale.

## Lettura dei dati

`load(uid, signal)` restituisce `[nome utente, elenco email, elenco numeri di telefono, indirizzo avatar, indicazione se è già stata impostata una password]`. Ogni recapito è rappresentato da `[valore, indicazione se è principale]`. Per ogni tipo di recapito è presente un unico elemento principale; un elenco vuoto è rappresentato da `[]` e l'assenza di un avatar da una stringa vuota. Non restituire la password.

```js
const profile = [
  'Mira',
  [['mira@example.com', true], ['work@example.com', false]],
  [['+8613900000000', true]],
  '/avatar/mira.webp',
  true
]
```

`uid` è l'ID utente della riga da cui è stata aperta la pagina delle impostazioni e può essere diverso dall'account corrente. Il server deve verificare lo stato di accesso e i permessi operativi in base a tale ID. In caso di fallimento del caricamento è possibile riprovare; al termine della pagina delle impostazioni il caricamento viene annullato e i risultati in ritardo vengono ignorati.

## Salvataggio dei dati

La funzione di callback può restituire direttamente un risultato oppure una Promise. Ad eccezione del caricamento e dell'invio del codice di verifica, al salvataggio riuscito viene restituito `1`, in caso di rifiuto `0`; in caso di errore della richiesta viene sollevata un'eccezione. In caso di fallimento, le inserzioni vengono mantenute. Durante il salvataggio sono vietati invii duplicati. Dopo la restituzione o la chiusura del popup, le operazioni già inviate continuano a essere eseguite e, in caso di successo, viene comunque notificato all'esterno l'aggiornamento.

- `rename(uid, name)` salva il nome utente con gli spazi iniziali e finali rimossi; questo corrisponde al nome visualizzato nell'elenco degli account.
- `upload(uid, file)` accetta un file PNG ritagliato di 512 × 512. In caso di successo restituisce un indirizzo dell'avatar visualizzabile; in caso di fallimento una stringa vuota. È possibile personalizzare la visualizzazione dell'avatar con `avatarField(upload, renderAvatar)`; `renderAvatar(dom, url)` restituisce una funzione di smontaggio. L'indirizzo dell'avatar deve essere leggibile da una canvas. Se il valore visualizzato è un identificatore di risorsa, è possibile fornire un terzo parametro `source(value, container)` che restituisce un indirizzo dell'immagine leggibile.
- Il quarto parametro di `avatarField(upload, renderAvatar, source, min_size)` consente di specificare la lunghezza minima del lato da ritagliare sull'immagine originale. Per impostazione predefinita, l'immagine viene visualizzata con un fattore 2, conservando 256 pixel. Se si utilizza il rendering predefinito, è possibile scrivere `avatarField(upload, undefined, undefined, 320)`. Se la decodifica dell'immagine fallisce o le dimensioni sono insufficienti, il salvataggio non è possibile.
- `changePassword(uid, current, next)` modifica la password. Al primo impostaggio, `current` è una stringa vuota. L'interfaccia verifica due volte la nuova password, mentre il server controlla sia la password corrente sia quella nuova.

## Più email e numeri di telefono

I due tipi di recapiti condividono lo stesso insieme di operazioni. Al primo tocco sulla matita si aggiunge direttamente un nuovo recapito. Se sono già presenti voci, toccando la matita si accede all'elenco di gestione, dove il pulsante più in basso consente di aggiungerne altri. Ogni voce può essere modificata. Dal menu degli altri elementi è possibile impostare un recapito come principale o confermarne la rimozione. Per rimuovere un recapito principale, è necessario prima impostarne un altro come principale.

- `send(uid, value, signal)` invia un codice di verifica a una nuova email o a un nuovo numero di telefono e restituisce i secondi di attesa prima di poterlo rispedire. In caso di fallimento dell'invio viene sollevata un'eccezione. L'invio viene interrotto al termine della modifica. I numeri di telefono includono il prefisso internazionale, ad esempio `+8613900000000`.
- `save(uid, previous, value, code)` convalida e aggiunge o sostituisce un recapito. Durante l'aggiunta, `previous` è una stringa vuota e la prima voce diventa automaticamente quella principale. Durante la sostituzione viene mantenuto lo stato di precedenza.
- `primary(uid, value)` imposta il valore specificato come unico elemento principale per quel tipo di recapito. L'elemento precedentemente principale viene mantenuto come elemento ordinario.
- `remove(uid, value)` rimuove un elemento non principale.

## Estensioni

`settings.push(customField)` aggiunge un componente personalizzato. `customField(dom, uid, profile, onSaved, open)` riceve il nodo di montaggio, l'ID utente, i dati correnti, la callback di aggiornamento e la funzione per aprire una sottopagina. Il componente può combinare [EditRow](https://webc.site/zh/ui/EditRow); al termine del salvataggio chiama `onSaved?.()` e restituisce una funzione di smontaggio per rilasciare i propri listener e le proprie risorse.

Chiamando `open(view)` si accede a una sottopagina. `view(body, setTitle, back)` monta il contenuto in `body`, permette di aggiornare il titolo chiamando `setTitle(text)` e restituisce una funzione di smontaggio. Al completamento del salvataggio o all'annullamento viene chiamato `back()`. Per le pagine a più livelli è possibile specificare come ricostruire la pagina precedente con `open(view, previous)`; in assenza di tale parametro, si torna alla pagina iniziale delle impostazioni.
