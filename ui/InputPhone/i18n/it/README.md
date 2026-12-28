# Campo di input per numeri di telefono con ricerca del prefisso nazionale o regionale

Utilizzare [SelectSearch](https://webc.site/zh/ui/SelectSearch) per filtrare per prefisso, nome della regione nella lingua corrente, nome inglese o codice regionale a due cifre. Selezionare con i tasti freccia su/giù, confermare con Invio e annullare con Esc. È anche possibile incollare nel campo del numero di telefono un numero completo preceduto dal segno più.

```js
const phone = InputPhone(form)
phone.init('Numero di telefono')
phone.setName('checkout')
```

```js
const { input, init, number, selection, unmount } = InputPhone(
  form, '+14165550123', 'CA+1'
)
init('Numero di telefono', '4165550123')
input.required = true
// Send number() when the form is submitted.
```

- Il terzo parametro di `InputPhone(dom, value = '', selected = '')` specifica la regione e il prefisso. Il valore iniziale può essere un numero locale o un numero completo che inizia con +; i numeri completi vengono suddivisi in base al prefisso più lungo.
- `init(label, hint?)` aggiorna sul posto l'etichetta e il suggerimento del numero di telefono. Quando si cambia la lingua dell'interfaccia, i nomi delle regioni vengono aggiornati tramite `Intl.DisplayNames` del browser.
- `input` è il campo di input per il numero locale. Anche il cambio di prefisso attiva l'evento `input` di questo campo.
- `number()` restituisce una stringa numerica con segno più e prefisso, rimuovendo spazi, parentesi e trattini ma conservando gli zeri iniziali. Restituisce una stringa vuota se il prefisso non è valido, il numero locale è vuoto, sono presenti caratteri non numerici o il numero totale di cifre supera 15. Le regole numeriche per ogni regione sono verificate dal lato business.
- `selection()` restituisce un identificatore di opzione composto da codice regionale e prefisso, ad esempio `CA+1`. Passando nuovamente questo valore al rimontaggio, è possibile distinguere le regioni che condividono lo stesso prefisso.
- `preference()` restituisce l'identificatore della regione selezionata; in caso di deduzione automatica, restituisce una stringa vuota. Passando nuovamente questo valore al rimontaggio, è possibile mantenere il comportamento di abbinamento automatico.
- `unmount()` chiude il menu a discesa, rimuove il binding con l'archiviazione e cancella nodi, listener e sottoscrizioni relative alla lingua.

## Prefisso predefinito e memoria locale

Se non vengono specificati né un numero iniziale né una regione, si legge in priorità una registrazione con lo stesso nome. In assenza di registrazioni, si utilizza la lingua corrente `LANG` di [$i18n](https://webc.site/zh/ui/$i18n) per dedurre la regione più comune tramite [country](https://webc.site/zh/ui/country). Ad esempio, per `zh` si sceglie +86, per `zh-TW` si sceglie +886 e per `ja` si sceglie +81. Se la regione non è presente nell'elenco degli SMS, si utilizza +86. Solo i campi di input vuoti e non modificati seguono il cambio di lingua per quanto riguarda il prefisso predefinito.

Per impostazione predefinita, non vengono effettuate operazioni di lettura/scrittura sull'archiviazione locale. Dopo aver chiamato `setName('checkout')`, il `name` del campo di input diventa `checkout` e, tramite [storeBind](https://webc.site/zh/ui/storeBind), la regione, il prefisso e il numero locale inseriti di recente vengono registrati in `webc:phone:checkout`. Le istanze con lo stesso nome vengono sincronizzate all'interno della stessa pagina e delle schede dello stesso sito. I campi indipendenti, come destinatario e contatti, devono utilizzare nomi diversi.

Cancellare il numero mantiene il prefisso. Chiamare `setName('')` interrompe la sincronizzazione, conservando il valore corrente e le registrazioni esistenti. I numeri vengono salvati in chiaro nel browser; su dispositivi condivisi, l'attivazione di questa funzione va valutata con cautela.

## Fonti dei prefissi

I prefissi sono stati raccolti sulla base dei [codici telefonici internazionali di Alibaba Cloud](https://help.aliyun.com/zh/sms/product-overview/dialing-codes) e integrati con i [prefissi +599 dei Caraibi olandesi](https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-OB.1190-2020-OAS-PDF-E.pdf#page=26) presenti nell'[elenco delle destinazioni SMS](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland). L'elenco è salvato localmente; l'effettiva disponibilità per l'invio dipende dall'attivazione del servizio SMS.
