# Invoervak vir selfoonnommers wat volgens land- of streekkode gesoek kan word

Gebruik [SelectSearch](https://webc.site/zh/ui/SelectSearch) om volgens skakelkode, die streeknaam in die huidige taal, Engelse naam of tweesyferige streekkode te filtreer. Gebruik die pylknoppies op en af om te kies, Enter om te bevestig, Esc om te kanselleer. Jy kan ook 'n volledige nommer met 'n plusteken in die selfoonnommervak plak.

```js
const phone = InputPhone(form)
phone.init('selfoonnommer')
phone.setName('checkout')
```

```js
const { input, init, number, selection, unmount } = InputPhone(
  form, '+14165550123', 'CA+1'
)
init('selfoonnommer', '4165550123')
input.required = true
// Send number() when the form is submitted.
```

- Die derde parameter van `InputPhone(dom, value = '', selected = '')` spesifiseer die streek en skakelkode. Die beginwaarde kan 'n plaaslike nommer of 'n volledige nommer met 'n + aan die begin wees; die volledige nommer word volgens die langste skakelkode opgesplits.
- `init(label, hint?)` werk die selfoonnommeretiket en die wysiging ter plekke by. Wanneer die koppelvlaktaal verander, word die streeknaam deur die blaaier se `Intl.DisplayNames` bygewerk.
- `input` is die invoervak vir die plaaslike nommer. Wanneer die skakelkode verander, word die `input`-gebeurtenis van hierdie invoervak ook geaktiveer.
- `number()` gee 'n nommerstring met 'n plusteken en skakelkode terug, sonder spasies, hakies en koppeltekens, maar met voorafgaande nullens behoue. Indien die skakelkode ongeldig is, die plaaslike nommer leeg is, nie-syfers voorkom of die totale aantal syfers meer as 15 is, gee dit 'n leë string terug. Die nommerreëls vir elke streek word deur die sake-eenheid gevalideer.
- `selection()` gee die opsie-identifiseerder terug wat uit die streekkode en skakelkode bestaan, byvoorbeeld `CA+1`. Indien hierdie waarde tydens hermontering oorgedra word, kan streke wat dieselfde skakelkode deel, onderskei word.
- `preference()` gee die gekose streekidentifiseerder terug; wanneer dit outomaties afgelei word, gee dit 'n leë string terug. Indien hierdie waarde tydens hermontering oorgedra word, kan die outomatiese ooreenstemming behoue bly.
- `unmount()` sluit die uittreklys, verbreek die bergingsbinding en verwyder die knoop, luisteraars en taalkundes.

## Standaard-skakelkode en plaaslike geheue

Wanneer geen beginnommer of -streek gespesifiseer word nie, word die rekord met dieselfde naam voorafkeuse gegee. Indien geen rekord bestaan nie, word die huidige taal `LANG` van [$i18n](https://webc.site/zh/ui/$i18n) gebruik om die algemeen gebruikte streek deur middel van [country](https://webc.site/zh/ui/country) af te lei. Byvoorbeeld: `zh` kies +86, `zh-TW` kies +886, `ja` kies +81. Indien die streek nie in die SMS-lys voorkom nie, word +86 gebruik. Slegs 'n leë invoervak wat nie bewerk is nie, volg die taalverandering en pas die standaard-skakelkode aan.

Standaard word plaaslike berging nie gelees of geskryf nie. Nadat `setName('checkout')` aangeroep is, is die invoervak se `name` `checkout`, en word die onlangs ingevoerde streek, skakelkode en plaaslike nommer deur [storeBind](https://webc.site/zh/ui/storeBind) in `webc:phone:checkout` aangeteken. Instansies met dieselfde naam word binne dieselfde bladsy en dieselfde oorsprong-oortjies gesinchroniseer. Onafhanklike velde soos ontvanger- en kontakbesonderhede moet verskillende name gebruik.

Wanneer die nommer gewis word, bly die skakelkode behoue. Roep `setName('')` aan om sinchronisering te stop, terwyl die huidige waarde en bestaande rekords behoue bly. Nommers word as klarteks in die blaaier bewaar; gebruik hierdie funksie versigtig op gedeelde toestelle.

## Bron van skakelkodes

Die skakelkodes is saamgestel volgens [Alibaba Cloud se internasionale telefoonkodes](https://help.aliyun.com/zh/sms/product-overview/dialing-codes) en aangevul met [die Nederlandse Karibiese skakelkode +599](https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-OB.1190-2020-OAS-PDF-E.pdf#page=26) volgens die [SMS-bestemmingslys](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland). Die lys word plaaslik bewaar; die werklike versendingsbereik hang af van die beskikbaarheid van die SMS-diens.
