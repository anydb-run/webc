# @webc.site/i18n

Viegls daudzvalodu laika apstākļu pārvaldības un slodzes modulis pēc pieprasījuma, kas darbojas gan tīmeklī, gan [Lynx](https://lynxjs.org/).

Izmantojot `globalThis[Symbol.for('webc:i18n')]`, tiek kopīgots reāllaika stāvokļa saskarne, nodrošinot, ka vairāki tiešsaistes importēti komponenti vai jauktas slodzes instances pašreizējā cilnē reāllaikā sinhronizē valodas pārslēgšanu; turklāt, izmantojot `BroadcastChannel`, šī informācija var tikt sinhronizēta arī ar citām cilnēm tajā pašā izcelsmē.

## Lietošana

Demonstrācija ir pieejama failā [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/i18n/examples/basic.js):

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
    [['Laipni lūdzam', ['Sveiki, ', 0]]],
    en: [['Welcome', ['Hello, ', 0]]]
  },
  tick = () => new Promise((done) => setTimeout(done, 0))

// Konfigurējiet atbalstītās valodas, sākuma valodu un asinhrono valodu pakotņu ielādētāju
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
// Pēc valodas maiņas automātiski lejupielādēt mērķa valodas pakotni un atkārtoti aktivizēt komponentu atgriezeniskos izsaukumus
langSet('en')
await tick()

unComp()
unWatch()
i18nReset()
```

## Interfeiss

### Stāvokļa mainīgie

- `LANG`: tikai lasāms, eksportē pašlaik spēkā esošo valodas kodu
- `LANG_LI`: eksportējamajā konfigurācijā ir tikai lasāms saraksts ar visām pieejamajām valodām

### langConf

`langConf(opts)` inicializē vai atjaunina izpildlaika konfigurāciju, pieņemot konfigurācijas objektu ar nosaukumiem:

- `lang_li`: pieejamo valodu kodu masīvs
- `lang`：piespiedu norādītā sākuma valoda; ja netiek norādīta, secīgi tiek lasīta `localStorage.L`, `lang_li[0]` vai izmantota rezerves vērtība `'zh'`
- `from_lang`: atgriezties pie avota valodas koda
- `lang_map`: valodu kodu un ražošanas valodu pakotņu adresu sasaistes objekts
- `base`：ražotnes pakas relatīvā ceļa prefikss, noklusējumā `'/'`
- `dev_base`：izstrādes režīma komponentu ielādes ceļa prefikss, noklusējumā `'/_i18n/'`
- `prod_load` / `dev_load`：pielāgoti asinhronie ielādētāji, piemēroti starpvedu tiltu izveidei vai atmiņas testēšanai

### langSet

`langSet(code)` pārslēdz pašreizējo valodu, atjaunina lokālo glabāšanu un ar `BroadcastChannel('webc:lang')` sinhronizē ar citām cilnēm tajā pašā izcelsmes domēnā, pēc tam paziņojot visiem abonentiem.

### onLang

`onLang(fn)` reģistrē globālu valodas maiņas atpakaļaizsauksmi; ja `LANG` jau ir inicializēts, tā tiek nekavējoties izpildīta, un atgriež atsvāres funkciju.

### $i18n

Kompilācijas laika aizstājējzīmju funkcija. Ja to tieši izsauk izpildlaikā, neatbildīgi pārrakstot ar [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile), tiek izraisīta izņēmuma kļūda.

### Kompilācijas rezultātu izpildlaika saskarne

Sekojošās funkcijas automātiski ģenerē un izsauk kompilācijas spraudnis vai neatkarīgs komponentu pakotnes veidotājs:

- Sevi ietveroša, pēc pieprasījuma ielādzamā saistīšana, kas paredzēta neatkarīgai eksportēšanai un tiešsaistes URL komponentēm; ja `langConf` netiek izsaukts eksplicīti, sākotnējā valoda tiek noteikta secīgi no `localStorage.L`, `navigator.language` un `from_lang`, bet valodu pakas tiek ielādētas un kešotas saskaņā ar `new URL(base_rel + lang + '.js', meta_url)`
- Ražošanas pilnās pakas režīmā saista komponentes ID; pēc pilnas pakas iegūšanas izsauc `apply` ar `bundle_li[comp_id]`, izmantojot pieprasījuma secības numuru, lai novērstu konkurentu nekārtīgu pārakstīšanu
- Attīstības režīmā pēc `comp_key` iegūst vienas komponentes ierakstus un reģistrē versijas numura atjaunošanas āķi
- `i18nDevDrop(comp_key)`：Attīstības režīmā palielina komponentes versijas numuru, notīra šīs komponentes kešatmiņu un nekavējoties atkārtoti iegūst pašreizējos ierakstus
- Aprēķina attīstības pakas pieprasījuma URL ar kešatmiņas noārdīšanas parametru `?v=`
- Lynx galvenajā pavedienā, saņemot no fona pārsūtītos datus, injicē tos ražošanas kešatmiņā un piemēro valodu
- `i18nReset()`：Atiestata izpildes laika kešatmiņu, aizver `BroadcastChannel` un notīra abonējumu un konfigurācijas stāvokli, lai nodrošinātu vienības testu izolāciju

### tplBind

Importēts no `@webc.site/i18n/tpl.js`：

- `tplBind(entry_li)`：Saista Lynx kompakto fragmentu masīvu (parasts veselais skaitlis apzīmē origīnā parametra interpolācijas indeksu, vienelementa masīvs `[idx]` apzīmē HTML izvairīšanās interpolāciju) kā izsaukamu virkni vai slēgtu funkciju.
