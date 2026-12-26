# Indtastningsfelt til telefonnumre med søgbar land- eller regionskoder

Brug [SelectSearch](https://webc.site/zh/ui/SelectSearch) til at filtrere efter landekode, regionsnavn på det aktuelle sprog, engelsk navn eller to-cifret regionkode. Vælg med piltasterne op/ned, bekræft med Enter, og afbryd med Esc. Du kan også indsætte et komplet nummer med plus i telefonnummerfeltet.

```js
const phone = InputPhone(form)
phone.init('Telefonnummer')
phone.setName('checkout')
```

```js
const { input, init, number, selection, unmount } = InputPhone(
  form, '+14165550123', 'CA+1'
)
init('Telefonnummer', '4165550123')
input.required = true
// Send number() when the form is submitted.
```

- Den tredje parameter i `InputPhone(dom, value = '', selected = '')` angiver region og landekode. Startværdien kan være et lokalt nummer eller et komplet nummer, der begynder med +. Et komplet nummer opdeles efter den længste landekode.
- `init(label, hint?)` opdaterer telefonnummerets label og hjælpetekst på stedet. Når grænsefladens sprog skiftes, opdateres regionsnavnet via browserens `Intl.DisplayNames`.
- `input` er indtastningsfeltet til det lokale nummer. Når landekoden skiftes, udløses der også en `input`-hændelse i dette felt.
- `number()` returnerer nummeret som en streng med plus og landekode, hvor mellemrum, parenteser og bindestreger fjernes, men indledende nuller bevarer. Hvis landekoden er ugyldig, det lokale nummer er tomt, der indeholder ikke-talstegn, eller det samlede cifertal overstiger 15, returneres en tom streng. Numre-regler for de enkelte regioner valideres af forretningsparten.
- `selection()` returnerer en valgfelt-identifikator bestående af regionkode og landekode, f.eks. `CA+1`. Hvis denne værdi sendes tilbage ved genmontering, kan regioner med fælles landekode skelnes fra hinanden.
- `preference()` returnerer den valgte regionsidentifikator. Ved automatisk udledning returneres en tom streng. Hvis denne værdi sendes tilbage ved genmontering, bevares den automatiske matchning.
- `unmount()` lukker rullemenuen, ophæver lagerbindingen og fjerner knudepunkter, lyttere og sprogbestillinger.

## Standardlandekode og lokal hukommelse

Hvis der ikke angives et startnummer eller en region, læses først en post med samme navn. Hvis ingen post findes, bruges den aktuelle sprogkode `LANG` fra [$i18n](https://webc.site/zh/ui/$i18n) til via [country](https://webc.site/zh/ui/country) at udlede en almindeligt anvendt region. F.eks. vælges +86 for `zh`, +886 for `zh-TW` og +81 for `ja`. Hvis regionen ikke findes i SMS-listen, bruges +86. Kun et tomt indtastningsfelt, der ikke er blevet redigeret, skifter standardlandekode sammen med sproget.

Standardmæssigt læses der ikke fra eller skrives der til det lokale lager. Efter anrop af `setName('checkout')` får indtastningsfeltet navnet `checkout`, og den senest indtastede region, landekode og det lokale nummer gemmes via [storeBind](https://webc.site/zh/ui/storeBind) i `webc:phone:checkout`. Instanser med samme navn synkroniseres på tværs af den samme side og faneblade med samme oprindelse. Uafhængige felter som modtager og kontaktpersoner bør bruge forskellige navne.

Sletning af nummeret bevarer landekoden. Anrop af `setName('')` stopper synkroniseringen, men bevarer den aktuelle værdi og eksisterende poster. Numrene gemmes som klartekst i browseren, så funktionen bør kun aktiveres med forsigtighed på delte enheder.

## Landekodernes oprindelse

Landekoderne er sammenstillet på grundlag af [Alibabas internationale telefonkoder](https://help.aliyun.com/zh/sms/product-overview/dialing-codes) og suppleret med [Nederlandske Caribiens landekode +599](https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-OB.1190-2020-OAS-PDF-E.pdf#page=26) ifølge [listen over SMS-destinationer](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland). Listen gemmes lokalt, men den faktiske afsendelsesmulighed afhænger af, hvilke områder SMS-tjenesten er aktiveret til.
