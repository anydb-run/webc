# Mobīlā numura ievades lauks ar meklējamu valstu un reģionu priekšskaitļu filtru

Izmantojiet [SelectSearch](https://webc.site/zh/ui/SelectSearch), lai filtrētu pēc priekšskaitļa, reģiona nosaukuma pašreizējā valodā, angļu nosaukuma vai divciparu reģiona koda. Atlasiet ar bultiņām ↑ un ↓, apstipriniet ar Enter un atceļiet ar Esc. Varat arī ielīmēt pilnu numuru ar plusa zīmi mobīlā numura laukā.

```js
const phone = InputPhone(form)
phone.init('Mobīlā numura')
phone.setName('checkout')
```

```js
const { input, init, number, selection, unmount } = InputPhone(
  form, '+14165550123', 'CA+1'
)
init('Mobīlā numura', '4165550123')
input.required = true
// Send number() when the form is submitted.
```

- `InputPhone(dom, value = '', selected = '')` trešais parametrs norāda reģionu un priekšskaitli. Sākuma vērtībā var ievadīt vietējo numuru vai pilnu numuru, kas sākas ar +; pilns numurs tiek sadalīts, izmantojot garāko pieejamo priekšskaitli.
- `init(label, hint?)` vietā atjaunina mobīlā numura etiķeti un norādi. Mainot saskarnes valodu, reģiona nosaukumu atjaunina pārlūkprogrammas `Intl.DisplayNames`.
- `input` ir vietējā numura ievades lauks. Priekšskaitļa maiņa izraisa arī šī ievades lauka `input` notikumu.
- `number()` atgriež numura virkni ar plusa zīmi un priekšskaitli, noņemot atstarpes, iekavas un domuzīmes, bet saglabājot vadošās nulles. Ja priekšskaitlis nav derīgs, vietējais numurs ir tukšs, numurā ir neskaitliski rakstzīmes vai kopējais ciparu skaits pārsniedz 15, tiek atgriezta tukša virkne. Numuru noteikumus katrā reģionā pārbauda pakalpojuma operators.
- `selection()` atgriež opcijas identifikatoru, kas sastāv no reģiona koda un priekšskaitļa, piemēram, `CA+1`. Ievadot šo vērtību atkārtotā piesaistē, var atšķirt reģionus ar kopīgu priekšskaitli.
- `preference()` atgriež izvēlētā reģiona identifikatoru; automātiskas noteikšanas gadījumā tiek atgriezta tukša virkne. Ievadot šo vērtību atkārtotā piesaistē, tiek saglabāta automātiskās atbilstības darbība.
- `unmount()` aizver izvēlnes lapu, atceļ glabātuves piesaisti un noņem mezglus, klausītājus un valodas abonējumus.

## Noklusējuma priekšskaitlis un vietējā atmiņa

Ja sākuma numurs un reģions nav norādīti, vispirms tiek lasīts vienāda nosaukuma ieraksts. Ja ieraksta nav, tiek izmantota [$i18n](https://webc.site/zh/ui/$i18n) pašreizējās valodas `LANG` vērtība, un ar [country](https://webc.site/zh/ui/country) tiek noteikts biežāk izmantotais reģions. Piemēram, `zh` atbilst +86, `zh-TW` — +886, bet `ja` — +81. Ja reģiona nav īsziņu sarakstā, tiek izmantots +86. Tikai nerediģēts tukšs ievades lauks maina noklusējuma priekšskaitli līdz ar valodas maiņu.

Pēc noklusējuma lokālā glabātavā nekas netiek ne lasīts, ne rakstīts. Izsaucot `setName('checkout')`, ievades lauka `name` kļūst par `checkout`, un ar [storeBind](https://webc.site/zh/ui/storeBind) pēdējie ievadītie reģions, priekšskaitlis un vietējais numurs tiek reģistrēti `webc:phone:checkout`. Vienāda nosaukuma instances tiek sinhronizētas tajā pašā lapā un tajā pašā domēnā atvērtajās cilnēs. Atsevišķiem laukiem, piemēram, saņēmēja un kontaktpersonas datiem, jāizmanto atšķirīgi nosaukumi.

Tīrot numuru, priekšskaitlis tiek saglabāts. Izsaucot `setName('')`, sinhronizācija tiek pārtraukta, taču pašreizējā vērtība un esošie ieraksti tiek saglabāti. Numurs tiek glabāts pārlūkprogrammā atklātā veidā, tāpēc koplietotās ierīcēs šo funkciju jāieslēdz piesardzīgi.

## Priekšskaitļu avots

Priekšskaitļi ir apkopoti, pamatojoties uz [Alibaba Cloud starptautiskajiem zvannu kodiem](https://help.aliyun.com/zh/sms/product-overview/dialing-codes), un papildināti ar [Nīderlandes Karību reģiona priekšskaitli +599](https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-OB.1190-2020-OAS-PDF-E.pdf#page=26) saskaņā ar [īsziņu galamērķu sarakstu](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland). Saraksts tiek glabāts lokāli; faktiskais nosūtīšanas diapazons ir atkarīgs no īsziņu pakalpojuma aktivizācijas.
