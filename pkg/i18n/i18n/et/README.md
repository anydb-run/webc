# @webc.site/i18n

Kergekaaluline mitmekeelne käitusaegse oleku haldus ja nõudmisel laadija veebis ning [Lynx](https://lynxjs.org/)is.

Kasutab `globalThis[Symbol.for('webc:i18n')]` kaudu jagatud reaalaja olekusiini, tagades, et mitmed veebist imporditud komponendid või hübriidlaadimise instantsid sünkroonivad keelevahetuse praeguses vahekaardis reaalajas, ning seda saab `BroadcastChannel`i kaudu sünkroonida teiste sama päritolu vahekaartidega.

## Kasutamine

Demo pärineb failist [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/i18n/examples/basic.js):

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
    zh: [['Tere tulemast', ['Tere, ', 0]]],
    en: [['Welcome', ['Hello, ', 0]]]
  },
  tick = () => new Promise((done) => setTimeout(done, 0))

// Konfiguratsioon toetab keeli, algkeelt ja asünkroonset keelepaketi laadurit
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
// Pärast keele vahetamist tõmmatakse automaatselt sihtkeele pakett ja käivitatakse uuesti aktiivsete komponentide tagasikutsed
langSet('en')
await tick()

unComp()
unWatch()
i18nReset()
```

## Liides

### Olekumuutujad

- `LANG`: kirjutuskaitstud eksport, mis väljastab praegu kehtiva keelekoodi
- `LANG_LI`: kirjutuskaitstud eksport, mis sisaldab konfiguratsioonis määratud kõigi saadaolevate keelte loendit

### langConf

`langConf(opts)` lähtestab või uuendab käitusaegset konfiguratsiooni, võtab vastu nimega konfiguratsiooniobjekti:

- `lang_li`: saadaolevate keelekoodide massiiv
- `lang`: sunnitud algkeel; kui see on välja jäetud, loetakse järjestikku `localStorage.L`, `lang_li[0]` või langetakse tagasi `'zh'` peale
- `from_lang`: varuvariandi lähtekeele kood
- `lang_map`: objekt, mis vastendab keelekoodid tootmiskeelepakettide aadressidega
- `base`: tootmispakettide suhtelise tee eesliide, vaikimisi `'/'`
- `dev_base`: arendusrežiimis komponendipõhise tõmbamise tee eesliide, vaikimisi `'/_i18n/'`
- `prod_load` / `dev_load`: kohandatud asünkroonsed laadurid, sobivad lõimedevaheliseks sillaks või mälus testimiseks

### langSet

`langSet(code)` vahetab praeguse keele, uuendab kohalikku salvestust ja sünkroonib selle `BroadcastChannel('webc:lang')` kaudu teiste sama päritolu vahekaartidega, seejärel teavitab kõiki tellijaid.

### onLang

`onLang(fn)` registreerib globaalse keelemuutuse tagasikutse; kui `LANG` on juba lähtestatud, käivitatakse see kohe üks kord ja tagastatakse sidumise tühistamise funktsioon.

### $i18n

Kompileerimisaegne kohatäitja märgistusfunktsioon. Kui seda käitusajal otse kutsuda ilma, et [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) oleks seda ümber kirjutanud, visatakse erind.

### Kompileeritud väljundi käitusaegne liides

Järgmised funktsioonid genereeritakse ja kutsutakse automaatselt kompileerimisplugina või eraldiseisva komponendi paketistaja poolt:

- `i18nComp(meta_url, from_lang, lang_li, base_rel, apply)`: isesisaldav nõudmisel laadimise sidumine eraldiseisva ekspordi ja veebis olevate URL-komponentide jaoks; kui `langConf` pole selgesõnaliselt kutsutud, sobitatakse algkeel järjestikku `localStorage.L`, `navigator.language` ja `from_lang` järgi ning keelepakett laaditakse ja puhverdatakse vastavalt `new URL(base_rel + lang + '.js', meta_url)`
- `i18nReg(comp_id, apply)`: tootmise täispaketi režiimis seotakse komponendi ID-ga, pärast täispaketi tõmbamist kutsutakse `apply` välja `bundle_li[comp_id]` kaudu ning päringu seerianumber väldib samaaegsete päringute vale järjekorra ülekirjutamist
- `i18nDev(comp_key, apply)`: arendusrežiimis tõmmatakse `comp_key` järgi üksiku komponendi kirjed ja registreeritakse versiooninumbri värskendamise konks
- `i18nDevDrop(comp_key)`: arendusrežiimis suurendatakse komponendi versiooninumbrit, tühjendatakse selle komponendi puhver ja tõmmatakse praegused kirjed kohe uuesti
- `devUrl(comp_key, code)`: arvutab arenduspaketi päringu URL-i koos `?v=` vahemälu tühistava parameetriga
- `i18nApply(code, bundle_li)`: Lynx pealõim võtab vastu taustalt saabunud andmed, sisestab need tootmispuhvrisse ja rakendab keele
- `i18nReset()`: lähtestab käitusaegse puhvri, sulgeb `BroadcastChannel`i ning tühjendab tellimuste ja konfiguratsiooni oleku, et seda saaks üksustestide isoleerimiseks kasutada

### tplBind

Impordi failist `@webc.site/i18n/tpl.js`:

- `tplBind(entry_li)`: seob Lynxi kompaktse fragmendi massiivi (tavaline täisarv tähistab algse parameetri interpoleerimise indeksit, üheelemendiline massiiv `[idx]` tähistab HTML-i jaoks escape'itud interpoleerimist) kutsutavaks stringiks või sulundfunktsiooniks.
