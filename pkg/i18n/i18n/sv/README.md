# @webc.site/i18n

Ett lättviktigt, flerspråkigt runtime-system för tillståndshantering och on-demand-laddning som sträcker sig över webben och [Lynx](https://lynxjs.org/).

Genom att dela en realtidsbuss för tillstånd via `globalThis[Symbol.for('webc:i18n')]` säkerställs att flera online-importerade komponenter eller hybridladdade instanser synkroniserar språkbyten i realtid inom samma flik. Synkroniseringen kan även spridas till andra flikar med samma ursprung via `BroadcastChannel`.

## Användning

Demonstrationen kommer från [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/i18n/examples/basic.js):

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
    ['Välkommen', ['Hej på dig!', 0]]
    en: [['Welcome', ['Hello, ', 0]]]
  },
  tick = () => new Promise((done) => setTimeout(done, 0))

// Konfigurera språkstöd, standardspråk och asynkron laddare för språkpaket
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
// Byt språk och hämta automatiskt språkpaketet för målspråket samt kör om aktiverade komponenters callbacks
langSet('en')
await tick()

unComp()
unWatch()
i18nReset()
```

## Gränssnitt

### Statusvariabel

- `LANG`: Skrivskyddad, exporterar den aktuella språkkoden som är i kraft
- LANG_LI: Läsbar lista över alla tillgängliga språk i exportkonfigurationen

### langConf

langConf(opts): Initierar eller uppdaterar körtidskonfigurationen och tar emot ett namngivet konfigurationsobjekt:

- `lang_li`: array med tillgängliga språkkoder
- tvingat initialt språk; om det utelämnas läses `localStorage.L`, `lang_li[0]` eller `'zh'` i tur och ordning som fallback
- `from_lang`：Återgå till källspråkskoden
- `lang_map`: ett mappningsobjekt från språkkoder till produktionspaketadresser för språk
- Prefix för den relativa sökvägen till produktionspaketet, standard är `'/'`
- `dev_base`：Hämtar sökvägsprefixet för komponenter i utvecklingsläge, standard är `'/_i18n/'`
- `prod_load` / `dev_load`: Anpassade asynkrona laddare, lämpliga för trådöverskridande broar eller minnestester

### langSet

`langSet(code)` växlar det aktuella språket, uppdaterar den lokala lagringen och synkroniserar via `BroadcastChannel('webc:lang')` till andra flikar med samma ursprung, och meddelar därefter alla prenumeranter.

### onLang

`onLang(fn)` registrerar en global callback för språkändringar; om `LANG` redan har initierats anropas den omedelbart en gång, och en funktion för att avregistrera returneras.

### $i18n

Funktioner med platshållarmarkörer för kompileringstiden. Om de anropas direkt under körning utan att ha bearbetats av [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) kommer ett undantag att kastas.

### Kompilerade produkters körtidsgränssnitt

Följande funktioner anropas automatiskt av kompileringstillägg eller fristående komponentpackare:

- `i18nComp(meta_url, from_lang, lang_li, base_rel, apply)`：En fristående, självförsörjande bindning för dynamisk laddning av komponenter avsedda för export och online-URL:er; om `langConf` inte anropas explicit matchas det initiala språket i tur och ordning från `localStorage.L`, `navigator.language` och `from_lang`, varefter språkpaketet laddas och cachas enligt `new URL(base_rel + lang + '.js', meta_url)`
- `i18nReg(comp_id, apply)`：Binder komponent-ID i helhetsläget för produktion; efter att hela paketet har hämtats anropas `apply` via `bundle_li[comp_id]`, med ett begärandenummer för att förhindra oordnad överskrivning vid samtidighet.
- `i18nDev(comp_key, apply)`：I utvecklingsläget hämtas enstaka komponentsträngar enligt `comp_key` och en hook för att uppdatera versionsnumret registreras
- `i18nDevDrop(comp_key)`：Ökar komponentens versionsnummer i utvecklingsläge, rensar komponentens cache och hämtar omedelbart den aktuella posten igen
- `devUrl(comp_key, code)`：Beräkna en utvecklingspaket-URL med en cachebrytande `?v=`-parameter
- `i18nApply(code, bundle_li)`：Efter att Lynx huvudtråd har tagit emot data från bakgrunden, injiceras den i produktionscachen och språket tillämpas.
- `i18nReset()`：Återställ körtidsbufferten, stäng `BroadcastChannel` och rensa prenumerationer samt konfigurationsstatus, avsett för isolering i enhetstester

### tplBind

Från `@webc.site/i18n/tpl.js` importeras:

- tplBind(entry_li): Binderar Lynx-tätt segmentarray (vanliga heltal representerar index för interpolering av ursprungliga parametrar, enkeltelementsarray `[idx]` representerar HTML-escapad interpolering) till en anropbar sträng eller en closure-funktion.
