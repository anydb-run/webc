# @webc.site/i18n

Gestione dello stato e caricamento on-demand multilingua, leggero, per il web e [Lynx](https://lynxjs.org/).

Condividendo il bus di stato in tempo reale tramite `globalThis[Symbol.for('webc:i18n')]`, si garantisce la sincronizzazione istantanea del cambio di lingua tra più componenti importati online o istanze caricate in modo misto nella scheda corrente; inoltre, tramite `BroadcastChannel`, la sincronizzazione può essere estesa ad altre schede della stessa origine.

## Utilizzo

Esempio tratto da [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/i18n/examples/basic.js):

```js
import {
  LANG,
  i18nReg,
  i18nReset,
  langConf,
  langSet,
  onLang
} from '@webc.site/i18n'

const PACKS = {
    Benvenuto, ['Ciao,', 0]]
    en: [['Welcome', ['Hello, ', 0]]]
  },
  tick = () => new Promise((done) => setTimeout(done, 0))

// Configura le lingue supportate, la lingua iniziale e il caricatore asincrono dei pacchetti linguistici
langConf({
  lang_li: ['zh', 'en'],
  lang: 'zh',
  prod_load: async (code) => PACKS[code]
})

const unWatch = onLang((code) => console.log('lang:', code)),
  unComp = i18nReg(0, ([title, greet]) => {
    console.log(LANG, '->', title, '|', greet('WebC'))
  })

await tick()
// Passare alla lingua desiderata per scaricare automaticamente il relativo pacchetto linguistico e rieseguire i callback dei componenti attivati
langSet('en')
await tick()

unComp()
unWatch()
i18nReset()
```

## Interfaccia

### Variabile di stato

- `LANG`: sola lettura, esporta il codice della lingua attualmente in uso
- `LANG_LI`：Esporta in sola lettura l'elenco completo delle lingue disponibili nella configurazione

### langConf

`langConf(opts)` inizializza o aggiorna la configurazione di runtime, accettando un oggetto di configurazione nominato:

- `lang_li`: array dei codici lingua disponibili
- `lang`: lingua iniziale forzata; se omesso, legge in sequenza `localStorage.L`, `lang_li[0]` o ricade su `'zh'`
- `from_lang`：codice della lingua sorgente di fallback
- `lang_map`：oggetto di mappatura dai codici lingua all'indirizzo del pacchetto linguistico di produzione
- `base`: prefisso del percorso relativo del pacchetto di produzione, predefinito `'/'`
- `dev_base`: prefisso del percorso di fetch per componente in ambiente di sviluppo, predefinito `'/_i18n/'`
- `prod_load` / `dev_load`: caricatori asincroni personalizzati, adatti a bridge inter-thread o test di memoria

### langSet

`langSet(code)` commuta la lingua corrente, aggiorna lo storage locale e sincronizza tramite `BroadcastChannel('webc:lang')` sugli altri tab dello stesso origine, quindi notifica tutti gli abbonati.

### onLang

`onLang(fn)` registra un callback globale per i cambi di lingua; se `LANG` è già inizializzato viene eseguito immediatamente una volta e restituisce una funzione di disassociazione.

### $i18n

Funzione segnaposto per il tempo di compilazione. Se chiamata direttamente a runtime senza essere stata riscritta da [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile), viene sollevata un'eccezione.

### Interfaccia runtime dei prodotti di compilazione

Le seguenti funzioni vengono generate e richiamate automaticamente dal plugin di compilazione o dal bundler di componenti autonomi:

- `i18nComp(meta_url, from_lang, lang_li, base_rel, apply)`: binding autocontenuto di caricamento on-demand per componenti in export autonomo e URL online; in assenza di chiamata esplicita a `langConf`, la lingua iniziale viene determinata in sequenza da `localStorage.L`, `navigator.language` e `from_lang`; il pacchetto di lingua viene caricato e memorizzato nella cache tramite `new URL(base_rel + lang + '.js', meta_url)`
- `i18nReg(comp_id, apply)`: modalità di produzione a pacchetto completo, associa l'ID del componente; dopo il fetch del pacchetto completo chiama `apply` con `bundle_li[comp_id]`; include un sequence number della richiesta per prevenire sovrascritture in ordine arbitrario in caso di concorrenza
- `i18nDev(comp_key, apply)`: in modalità di sviluppo, fetch delle voci del singolo componente in base a `comp_key` e registrazione di un hook di aggiornamento del numero di versione
- `i18nDevDrop(comp_key)`: in modalità di sviluppo, incrementa il numero di versione del componente, svuota la cache di tale componente e rilancia immediatamente il fetch delle voci correnti
- `devUrl(comp_key, code)`: calcola l'URL della richiesta del pacchetto di sviluppo con il parametro di invalidazione cache `?v=`
- `i18nApply(code, bundle_li)`: la thread principale di Lynx riceve i dati dal backend, li inietta nella cache di produzione e applica la lingua
- `i18nReset()`: azzera la cache runtime, chiude `BroadcastChannel` e svuota lo stato di sottoscrizioni e configurazioni, utile per l'isolamento nei test unitari

### tplBind

Da `@webc.site/i18n/tpl.js` importare:

- `tplBind(entry_li)`: associa un array di frammenti compatti Lynx (un intero semplice indica l'indice di interpolazione del parametro grezzo, un array a un elemento `[idx]` indica l'interpolazione con escape HTML) a una stringa chiamabile o a una funzione closure.
