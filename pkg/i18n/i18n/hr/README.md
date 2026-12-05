# @webc.site/i18n

Lagan višeznačni runtime za upravljanje stanjem i učitavanje po zahtjevu koji radi preko Weba i [Lynx](https://lynxjs.org/).

Putem `globalThis[Symbol.for('webc:i18n')]` dijeli se sabirnica stanja u stvarnom vremenu, čime se osigurava da se promjene jezika među više internih komponenti ili hibridno učitanih instanci odmah sinkroniziraju u trenutnoj kartici, a putem `BroadcastChannel` mogu se sinkronizirati i s drugim karticama iste izvorne domene.

## Korištenje

Primjer je dostupan u [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/i18n/examples/basic.js):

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
    zh: [['Dobro došli', ['Zdravo, ', 0]]],
    en: [['Welcome', ['Hello, ', 0]]]
  },
  tick = () => new Promise((done) => setTimeout(done, 0))

// Konfigurirajte podržane jezike, početni jezik i asinkroni učitavač jezičnih paketa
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
// Nakon promjene jezika automatski se preuzima jezični paket i ponovno pokreću aktivirani povratni pozivi komponenti
langSet('en')
await tick()

unComp()
unWatch()
i18nReset()
```

## Interfejsi

### Varijable stanja

- `LANG`: samo za čitanje, izbacuje trenutačno aktivni jezični kod
- `LANG_LI`: samo za čitanje, izbacuje popis svih dostupnih jezika iz konfiguracije

### langConf

`langConf(opts)` inicijalizira ili ažurira runtime konfiguraciju i prihvaća objekt s imenovanim postavkama:

- `lang_li`: niz kodova dostupnih jezika
- `lang`: prisilno zadan početni jezik; ako se izostavi, redom se čitaju `localStorage.L`, `lang_li[0]` ili se kao rezervna vrijednost uzima `'zh'`
- `from_lang`: izvorni jezični kod za povrat
- `lang_map`: objekt preslikavanja jezičnih kodova u adrese produkcijskih jezičnih paketa
- `base`: prefiks relativne putanje produkcijskih paketa, zadano `'/'`
- `dev_base`: prefiks putanje za preuzimanje paketa po komponenti u razvoju, zadano `'/_i18n/'`
- `prod_load` / `dev_load`: prilagodljivi asinkroni učitavači, prikladni za mostove između niti ili testiranja memorije

### langSet

`langSet(code)` mijenja trenutačni jezik, ažurira lokalnu pohranu i putem `BroadcastChannel('webc:lang')` sinkronizira promjenu s drugim karticama iste izvorne domene, a zatim obavještava sve pretplatnike.

### onLang

`onLang(fn)` registrira globalni povratni poziv za promjenu jezika; ako je `LANG` već inicijaliziran, funkcija se odmah izvrši jednom, a vraća se funkcija za

### $i18n

Funkcija rezerviranog mjesta u fazi kompilacije. Ako se ne transformira putem [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) i pozove se izravno u runtimeu, bacit će se iznimka.

### Sučelje runtimea za izlaz kompilacije

Sljedeće funkcije automatski generiraju i pozivaju kompilacijski dodatak ili samostalna alatka za pakiranje komponenti:

- `i18nComp(meta_url, from_lang, lang_li, base_rel, apply)`: samostalan veznik učitavanja po potrebi za samostalne izvoze i online URL komponente; ako se `langConf` ne pozove eksplicitno, početni jezik određuje se redom iz `localStorage.L`, `navigator.language` i `from_lang`, a jezični pak učitava se i kešira putem `new URL(base_rel + lang + '.js', meta_url)`
- `i18nReg(comp_id, apply)`: u produkcijskom režimu cjelovite bundle veže ID komponente; nakon preuzimanja bundle poziva `apply` s `bundle_li[comp_id]`, s rednim brojevima zahtjeva za sprječavanje istovremenog prekrivanja u neispravnom redoslijedu
- `i18nDev(comp_key, apply)`: u razvojnom režimu preuzima unose jedne komponente po `comp_key` i registrira kuku za osvježavanje verzije
- `i18nDevDrop(comp_key)`: u razvojnom režimu uvećava broj verzije komponente, briše keš te komponente i odmah ponovno preuzima trenutne unose
- `devUrl(comp_key, code)`: izračunava URL zahtjeva razvojne bundle s parametrom za poništavanje keša `?v=`
- `i18nApply(code, bundle_li)`: nakon što glavna nit Lynxa primije podatke iz pozadinskog procesa, ubacuje ih u produkcijski keš i primjenjuje jezik
- `i18nReset()`: poništava runtime keš, zatvara `BroadcastChannel` i briše stanje pretinoga i konfiguracije; služi za izolaciju u jediničnim testovima

### tplBind

Uvoz iz `@webc.site/i18n/tpl.js`:

- `tplBind(entry_li)`: veže Lynxov kompaktan niz fragmenata (obični cijeli brojevi označavaju indekse sirove interpolacije parametara, jednočlani niz `[idx]` označava HTML-eskapiranu interpolaciju) u pozivabilan string ili funkciju zatvaranja.
