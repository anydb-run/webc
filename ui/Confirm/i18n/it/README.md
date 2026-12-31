# Attendere la conferma dell'utente prima di eseguire l'operazione

Applicabile a operazioni che richiedono una conferma aggiuntiva, come l'aggiornamento dei token o l'eliminazione di record. Cliccando su "Conferma" restituisce `true`; annullando, premendo Esc, cliccando sull'overlay o sul pulsante di chiusura in basso restituisce `false`. Una volta chiusa la finestra modale e ripristinato il focus originale, il chiamante decide se avviare la richiesta.

```js
if (await Confirm('Aggiornare il token?')) await refresh()
```

## Nominare i pulsanti in base all'operazione

```js
const accepted = await Confirm(
  'Eliminare il token?',
  'Una volta eliminato, non sarà possibile ripristinarlo. Le applicazioni associate perderanno l'accesso.',
  'Elimina token',
  'Mantieni'
)
if (accepted) await removeToken()
```

- `Confirm(title, detail?, accept?, cancel?)` restituisce `Promise<boolean>`. Il titolo è obbligatorio; la descrizione è nascosta per impostazione predefinita, mentre i pulsanti mostrano di default「Conferma」e「Annulla」.
- Tutti i testi vengono visualizzati come testo semplice. All'apertura, il focus è sul pulsante di annullamento; premendo Tab si passa da un pulsante all'altro, mentre Invio o Spazio eseguono l'operazione corrente.
- Ciascuna chiamata attende in modo indipendente. In caso di sovrapposizione, Esc annulla solo lo strato più in alto.

## Aggiornare il testo e chiudere in anticipo

```js
const [result, init, close] = confirmOpen('Eliminare il token?')
init('Eliminare il token?', 'Una volta eliminato, non sarà possibile ripristinarlo.', 'Elimina', 'Mantieni')
```

- Nel callback `$i18n` della pagina, chiamare `init(title, detail?, accept?, cancel?)` per aggiornare il testo sul posto mantenendo il focus. I testi predefiniti dei pulsanti si aggiornano in base alla lingua.
- Al dismount della pagina, chiamare `close()` per annullare solo questa conferma; chiamate successive non hanno effetto. Il valore restituito da `await result` è identico a quello di `await Confirm(...)`.
- Quando si personalizza il layout [Box](https://webc.site/zh/ui/Box), `confirmMount(card, done)` restituisce `[init, unmount]`. Cliccando su un pulsante vengono chiamati `done(true)` o `done(false)`; la chiusura e lo smontaggio sono gestiti dal livello esterno.
