# Ielādējiet vārdnīcu pēc vajadzības un, mainot valodu, atjauniniet komponentu tajā pašā vietā

Komponenti abonē tekstu, izmantojot `$i18n`. Vairāki komponenti koplieto pašreizējo valodu, un viena avota cilnes sinhronizējas, izmantojot `BroadcastChannel`. Ja nepieciešama valodas izvēles poga, izmantojiet to kopā ar [I18n](../../../I18n/i18n/zh/README.md).

## Mainiet valodu

WebC vietnes un neatkarīgie priekšskatījumi tiek automātiski inicializēti. Ja lietojumprogrammu veidojat paši, pirms komponentu piesaistīšanas iestatiet valodu sarakstu un avota valodu. Ja trešais parametrs tiek izlaists, `init` automātiski nosaka sākuma valodu.

```js
const lang_li = ['zh', 'en']
const unLang = init(lang_li, 'zh')
const un = onLang((lang) => {
  document.documentElement.lang = lang
})
setLang('en')
```

- Pirms lietojumprogrammas beigām vispirms izsauciet `un()`, lai pārtrauktu savu abonēšanu, un pēc tam izsauciet `unLang()`, lai aizvērtu starpcilņu kanālu, notīrītu kešatmiņu un pārtrauktu vārdnīcas piesaisti. Pēc atkārtotas inicializēšanas vecā tīrīšanas funkcija neaizver jauno instanci.
- `init(lang_li, source, initial?)`: iestata pieejamo valodu sarakstu un avota valodu; ja `initial` tiek izlaists, valoda tiek noteikta automātiski. Atgriež tīrīšanas funkciju. Izsaukums bez parametriem pārtrauc klausīšanos, aizver kanālu un iztukšo kešatmiņu.
- `LANG` un `LANG_LI` attiecīgi apzīmē pašreizējo valodu un pieejamo valodu sarakstu.
- `langDetect(lang_li, source, candidate?)` secīgi pārbauda norādīto valodu, lokālo glabātuvi un pārlūkprogrammas preferences, bet beigās atgriežas pie avota valodas vai saraksta pirmā elementa.
- `onLang(fn)` nekavējoties izsauc funkciju vienu reizi, ja valoda jau ir pieejama. Atinstalēšanas laikā izsauciet atgriezto `un()`.
- `setLang(code)` atjaunina pašreizējo valodu un informē abonētājus. Atkārtota tās pašas valodas iestatīšana neizraisa atjaunināšanu.

## Komponentu tekstu

```js
const un = $i18n((copy, failed) => {
  $txt(tip, has_error ? failed : copy)
})
```

`$i18n` ir jāapstrādā WebC kompilatoram. Atgriešanas funkcijas parametrs atbilst komponenta avota valodas `_.nt` atslēgai. Atinstalēšanas laikā izsauciet `un()`. Darbības laikā ignorējiet vecos pieprasījumus, kas atgriezti pirms valodas maiņas vai pēc atinstalēšanas. Ja pašreizējais pieprasījums neizdodas, saglabājiet jau parādīto tekstu, izdrukājiet kļūdu konsolē un notīriet neveiksmīgā pieprasījuma kešatmiņu. Nākamreiz, ielādējot šo valodu, pieprasījumu var atkārtot. Komponenti, kas instalēti tieši vai importēti no CDN, jau ir kompilēti.

## Ielādes veidi

- Visai vietnei izmantojiet `setPacks(prefix, hash_li)`; `hash_li` secība atbilst valodu sarakstam. `setProdLoad(load)` reģistrē pielāgotu ielādētāju; `load(code)` atgriež Promise, kas tiek izšķīdināts divdimensiju masīvā, kurā komponenti sakārtoti pēc numura, bet katra komponenta ieraksti — pēc kompilācijas secības. Atkārtota reģistrēšana iztukšo visas vietnes valodu pakotņu kešatmiņu.
- `langWait(code)` iepriekš ielādē visas vietnes valodu pakotni. Tas lasa kešatmiņu atbilstoši valodas saskaņošanas rezultātam, un ielādes neveiksmes gadījumā izraisa kļūdu. Izstrādes režīmā no `$i18n/dev.js` importējiet `devWait(comp_key, code)`, lai iepriekš ielādētu viena komponenta vārdnīcu.
- `i18nReg(comp_id, apply)` abonē visas vietnes vārdnīcu; `i18nComp(meta_url, source, lang_li, base_rel, apply)` abonē neatkarīga komponenta vārdnīcu; `i18nDemo(source, lang_li, prefix, hash_li, apply)` abonē tiešsaistes demonstrācijas vārdnīcu. Visas trīs funkcijas atgriež tīrīšanas funkciju, un `apply` saņem komponentam atbilstošu ierakstu masīvu vai objektu.
- `@webc.site/ui/$i18n/dev.js` eksportē arī `i18nDev(key, apply)`, `i18nDevDrop(key)`, `devWait(key, code)` un `devWatch(path, refresh = i18nDevDrop)`. `devWatch` atgriež pārtraukšanas funkciju, kas, lapai kļūstot slēptai, automātiski aizver notikumu plūsmu. Komponentu avotkods vienmēr izmanto `$i18n`; izstrādes kompilators automātiski izvēlas izstrādes ieejas punktu, bet lejupielādējamajā un CDN versijā nav iekļauta karstās atjaunināšanas loģika.
