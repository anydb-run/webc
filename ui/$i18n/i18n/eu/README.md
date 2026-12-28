# Hiztegia beharren arabera kargatu; hizkuntza aldatzean, osagaia bere lekuan eguneratu

Osagaiek `$i18n` bidez harpidetzen dute testua. Hainbat osagaik uneko hizkuntza partekatzen dute, eta jatorri bereko orriek `BroadcastChannel` bidez sinkronizatzen dute. Hizkuntza aukeratzeko botoia behar bada, [I18n](../../../I18n/i18n/zh/README.md) osagarri gisa erabili.

## Hizkuntza aldatu

WebC guneek eta aurrebista independenteek automatikoki hasiko dute. Aplikazioa zeuk osatzen baduzu, ezarri hizkuntzen zerrenda eta jatorrizko hizkuntza osagaiak muntatu aurretik. Hirugarren parametroa utziz gero, `init`-ek automatikoki detektatuko du hasierako hizkuntza.

```js
const lang_li = ['zh', 'en']
const unLang = init(lang_li, 'zh')
const un = onLang((lang) => {
  document.documentElement.lang = lang
})
setLang('en')
```

- Aplikazioa ixtean, deitu lehenik `un()` bere harpidetza bertan behera uzteko, eta gero `unLang()` orri arteko kanala ixteko, kuxka garbitzeko eta hiztegiaren lotura geldiarazteko. Hasiera berriro egin ondoren, garbitze-funtzio zaharrak ez du instantzia berria ixten.
- `init(lang_li, source, initial?)`: hizkuntza erabilgarrien zerrenda eta jatorrizko hizkuntza ezartzen ditu; `initial` utziz gero, automatikoki detektatzen du, eta garbitze-funtzio bat itzultzen du. Parametrorik gabe deitzean, entzutasuna geldiarazten du, kanala ixten du eta kuxka huts egiten du.
- `LANG` eta `LANG_LI` dira, hurrenez hurren, uneko hizkuntza eta hizkuntza erabilgarrien zerrenda.
- `langDetect(lang_li, source, candidate?)`-k, ordena horretan, adierazitako hizkuntza, biltegiratze lokalaren datuak eta arakatzailearen nahitasunak probatzen ditu; azkenik, jatorrizko hizkuntzara edo zerrendako lehen elementura itzultzen da.
- `onLang(fn)`-ek berehala deitzen du behin, hizkuntza dagoenean. Desmuntatzean, deitu itzulitako `un()`-ri.
- `setLang(code)`-k uneko hizkuntza eguneratzen du eta harpidetuei jakinarazten die. Hizkuntza bera berriro ezartzean, ez da berritzen.

## Osagaien testua

```js
const un = $i18n((copy, failed) => {
  $txt(tip, has_error ? failed : copy)
})
```

`$i18n`-ek WebC konpiladorearen esku-hartzea behar du. Itzulkiaren parametroek osagaiaren jatorrizko hizkuntzako `_.nt` giltzak dira. Desmuntatzean, deitu `un()`-ri. Exekuzioan, baztertu hizkuntza aldatu aurretik edo desmuntatu ondoren itzultzen diren eskaera zaharrak. Uneko eskaerak huts egiten badu, mantendu erakutsita dagoen testua, erakutsi akatsa kontsolean eta garbitu huts egin duen kuxka. Hurrengo aldiz hizkuntza hori kargatzean, eskaera berriz egin daiteke. Zuzenean instalatutako edo CDN bidez inportatutako osagaiek dagoeneko konpilazioa amaituta dute.

## Kargatzeko moduak

- Gune osoan, erabili `setPacks(prefix, hash_li)`; `hash_li`-ren ordena hizkuntzen zerrendaren berdina da. `setProdLoad(load)`-k kargatzaile pertsonalizatu bat erregistratzen du; `load(code)`-k Promise bat itzultzen du, osagaien zenbakien arabera ordenatutako bi dimentsioko array gisa, eta osagai bakoitzeko sarrerak konpilazio-ordenan daude. Berriro erregistratzean, gune osoaren hizkuntza-paketen kuxka garbitzen da.
- `langWait(code)`-k gune osoaren hizkuntza-paketa aurrekargatzen du. Hizkuntzaren emaitzen arabera irakurtzen du kuxkatik, eta kargatzeak huts egiten badu, akats bat jaurtitzen du. Garapen-moduan, inportatu `$i18n/dev.js`-tik `devWait(comp_key, code)` osagai bakar baten hiztegia aurrekargatzeko.
- `i18nReg(comp_id, apply)`-k gune osoaren hiztegiarekin harpidetzen du; `i18nComp(meta_url, source, lang_li, base_rel, apply)`-k osagai independente baten hiztegiarekin harpidetzen du; `i18nDemo(source, lang_li, prefix, hash_li, apply)`-k lineako demonstrazio baten hiztegiarekin harpidetzen du. Hiruak garbitze-funtzio bat itzultzen dute, eta `apply`-k osagaiari dagokion sarreren arraya edo objektua jasotzen du.
- `@webc.site/ui/$i18n/dev.js`-k, halaber, `i18nDev(key, apply)`, `i18nDevDrop(key)`, `devWait(key, code)` eta `devWatch(path, refresh = i18nDevDrop)` esportatzen ditu. `devWatch`-k geldiarazte-funtzio bat itzultzen du, eta orria ezkutatzean gertaera-fluxua automatikoki ixten du. Osagaien kode-iturriak guztiek `$i18n` erabiltzen dute; garapen-konpiladoreak automatikoki aukeratzen du garapeneko sarrera, eta deskargatutako bertsioak eta CDN bertsioak ez dute hot-update logikarik barne hartzen.
