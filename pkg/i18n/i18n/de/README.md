# @webc.site/i18n

Leichtgewichtiges mehrsprachiges Runtime-Zustandsmanagement und On-Demand-Loader für Web und [Lynx](https://lynxjs.org/).

Über `globalThis[Symbol.for('webc:i18n')]` wird eine geteilte Echtzeit-Zustandsbuse bereitgestellt, die sicherstellt, dass mehrere online importierte Komponenten oder gemischte Ladefunktionen Sprachwechsel in der aktuellen Registerkarte synchron abbilden; über `BroadcastChannel` lässt sich die Synchronisierung auf weitere Registerkarten desselben Ursprungs erweitern.

## Verwendung

Demonstration aus [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/i18n/examples/basic.js):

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
    zh: [['Willkommen', ['Hallo,', 0]]],
    en: [['Welcome', ['Hello, ', 0]]]
  },
  tick = () => new Promise((done) => setTimeout(done, 0))

// Konfiguration für unterstützte Sprachen, anfängliche Sprache und asynchronen Sprachpaket-Loader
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
// Nach dem Sprachwechsel wird das Zielsprachpaket automatisch geladen und die aktiven Komponentencallbacks erneut ausgeführt
langSet('en')
await tick()

unComp()
unWatch()
i18nReset()
```

## Schnittstelle

### Zustandsvariablen

- `LANG`: nur lesbarer Export des aktuell aktiven Sprachcodes
- `LANG_LI`: nur lesbarer Export der gesamten verfügbaren Sprachliste aus der Konfiguration

### langConf

`langConf(opts)` initialisiert oder aktualisiert die Runtime-Konfiguration und erwartet ein benanntes Konfigurationsobjekt:

- `lang_li`: Array der verfügbaren Sprachcodes
- `lang`: erzwungene anfängliche Sprache; bei Weglassung werden nacheinander `localStorage.L`, `lang_li[0]` oder `'zh'` als Fallback gelesen
- `from_lang`: Fallback-Quellsprachcode
- `lang_map`: Mapping-Objekt von Sprachcodes zu Adressen der Produktions-Sprachpakete
- `base`: relativer Pfadprefix für Produktionspakete, Standard `'/'`
- `dev_base`: Pfadprefix für die komponentenbasierte Abrufung im Entwicklungsmodus, Standard `'/_i18n/'`
- `prod_load` / `dev_load`: benutzerdefinierte asynchrone Loader, geeignet für Cross-Thread-Bridging oder In-Memory-Tests

### langSet

`langSet(code)` wechselt die aktuelle Sprache, aktualisiert den lokalen Speicher und synchronisiert über `BroadcastChannel('webc:lang')` auf weitere Registerkarten desselben Ursprungs; anschließend werden alle Abonnenten benachrichtigt.

### onLang

`onLang(fn)` registriert einen globalen Sprachwechsel-Callback; falls `LANG` bereits initialisiert ist, wird er sofort einmalig ausgeführt und eine Abmeldefunktion zurückgegeben.

### $i18n

Platzhalter-Markierungsfunktion für die Kompilierungsphase. Wird sie ohne vorherige Umwandlung durch [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) zur Laufzeit direkt aufgerufen, wird eine Ausnahme geworfen.

### Runtime-Schnittstelle des Kompilierungsergebnisses

Die folgenden Funktionen werden vom Kompilier-Plugin oder vom eigenständigen Komponenten-Bundler automatisch aufgerufen:

- `i18nComp(meta_url, from_lang, lang_li, base_rel, apply)`: selbstständige On-Demand-Ladebindung für eigenständig exportierte und Online-URL-Komponenten; falls `langConf` nicht explizit aufgerufen wurde, wird die anfängliche Sprache nacheinander aus `localStorage.L`, `navigator.language` und `from_lang` ermittelt, und das Sprachpaket wird gemäß `new URL(base_rel + lang + '.js', meta_url)` geladen und zwischengespeichert
- `i18nReg(comp_id, apply)`: Bindung der Komponenten-ID im Produktions-Gesamtpaket-Modus; nach dem Abrufen des Gesamtpakets wird `apply` mit `bundle_li[comp_id]` aufgerufen, versehen mit einer Request-Sequenznummer zur Vermeidung von Überbuchungen durch unsortierte parallele Antworten
- `i18nDev(comp_key, apply)`: im Entwicklungsmodus werden die Einträge einer einzelnen Komponente anhand von `comp_key` abgerufen und ein Versions-Refresh-Hook registriert
- `i18nDevDrop(comp_key)`: im Entwicklungsmodus wird die Komponentenversionsnummer inkrementiert, der Zwischenspeicher der Komponente geleert und die aktuellen Einträge sofort erneut abgerufen
- `devUrl(comp_key, code)`: berechnet die Entwicklungs-Paket-Request-URL mit dem `?v=`-Cache-Busting-Parameter
- `i18nApply(code, bundle_li)`: nach dem Empfang der vom Hintergrundprozess übermittelten Daten durch den Lynx-Hauptthread werden diese in den Produktions-Zwischenspeicher injiziert und die Sprache angewendet
- `i18nReset()`: setzt den Runtime-Zwischenspeicher zurück, schließt den `BroadcastChannel` und leert den Abo- und Konfigurationszustand; dient der Isolation in Unit-Tests

### tplBind

Import aus `@webc.site/i18n/tpl.js`:

- `tplBind(entry_li)`: bindet ein Lynx-Kompakt-Fragment-Array (ganze Zahlen stehen für Raw-Parameter-Indizes, Ein-Element-Arrays `[idx]` für HTML-escaped Parameter) als aufrufbaren String oder Closures-Callback.
