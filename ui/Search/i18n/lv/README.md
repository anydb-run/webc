# Globālā komandu paneļa meklēšanas komponents

Apaļš matēta stikla meklēšanas poga ar uznirstošo filtrēšanas paneli; atbalsta `/` un `Cmd+K` īsinājumtaustiņus, mainot valodu, automātiski atjaunina meklēšanas datu avotu bez lapas atjaunināšanas, atbalsta klaviatūras augšup/lejup izvēli un mobilo virtuālās klaviatūras pielāgojošu izkārtojumu.

## Galvenie integrācijas punkti

Atveriet paneli, lai sāktu ievadīt. Komponents vienlaikus ielādē meklēšanas saraksta moduli un datus; gaidīšanas laikā tiek rādīts `Load`, neizdošanās gadījumā var mēģināt vēlreiz. Izvēloties rezultātu, `onPick(item)` saņem pilno ierakstu, un lietojumprogramma nosaka, kā navigēt. Ja paneli vēlaties atvērt tikai vienu reizi, izsauکاتiet `searchOpen` un saglabājiet tā atgriezto slēgšanas funkciju.

## Lietošanas piemērs

```js
const [init, unmount] = Search(
  nav_right,
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)
init(fetchCatalog)
```

Ja dati ir no komponenta vārdnīcas, var tieši inicializēt vārdnīcas atgriešanas funkcijā. Mainoties valodai, atkārtoti izsauکاتiet `init`; atvērtais panelis atsvaidzinās ar jauno sarakstu, saglabājot meklēšanas vārdu.

```js
const un_i18n = $i18n((copy_title, copy_brief) => {
  init(() => [[copy_title, copy_brief, '/Copy']])
})
```

Aizverot lapu, vispirms izsauکاتiet `un_i18n()`, lai atceļtu ārējo abonējumu, tad izsauکاتiet `unmount()`, lai aizvērtu paneli un atbrīvotu taustiņu saīsnes.

## Parametri un eksportēšana

- Aizvanot `Search(dom, pop_dom, onPick?)`, tiek pievienota meklēšanas poga un taustiņu saīsinājumi; atgriež `[init, unmount]`. Izmantojiet `init(sourceGet)`, lai iestatītu vai nomainītu ielādēšanas funkciju.
- Eksports ar nosaukumu `searchOpen(pop_dom, sourceGet, onPick, onClose, onPushSub)`: tieši atver meklēšanas paneli un atgriež aizvēršanas funkciju
- `sourceGet(lang, signal)` saņem valodas kodu un neobligātu atcelšanas signālu; atgriež ierakstu masīvu vai šo masīvu atrisinošu Promise. Katrs elements ir `[name, brief, href?]` — attiecīgi nosaukums, kopsavilkums un neobligats fails. Bez rezultātiem atgriež `[]`. Pārslēdzot valodu, nomainot datu avotu vai aizverot paneli, tiek apturēts vecais signāls; vēla rezultāti nepārklāj jauno sarakstu.
- `onPick(item)` saņem pilno izvēlēto ierakstu; atgriešanas vērtība nav nepieciešama. Komponents uzreiz aizver paneli pēc izsaukšanas.
