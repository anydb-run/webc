# Inndatafelt for telefonnumre med søkbar land- eller regionskode

Bruk [SelectSearch](https://webc.site/zh/ui/SelectSearch) til å filtrere etter regionsnummer, regionsnavn på gjeldende språk, engelsk navn eller to-sifret regionkode. Velg med opp- og nedtastene, bekreft med Enter, og avbryt med Esc. Du kan også lime inn et komplett nummer med plustegn i telefonnummerfeltet.

```js
const phone = InputPhone(form)
phone.init('telefonnummer')
phone.setName('checkout')
```

```js
const { input, init, number, selection, unmount } = InputPhone(
  form, '+14165550123', 'CA+1'
)
init('telefonnummer', '4165550123')
input.required = true
// Send number() when the form is submitted.
```

- `InputPhone(dom, value = '', selected = '')` – den tredje parameteren angir region og regionsnummer. Startverdien kan være et lokalt nummer eller et komplett nummer som begynner med +. Et komplett nummer deles opp basert på det lengste regionsnummeret.
- `init(label, hint?)` oppdaterer telefonnummeretiketten og hjelpeteksten på stedet. Når grensesnittsspråket endres, oppdateres regionsnavnet via nettleserens `Intl.DisplayNames`.
- `input` er inndatafeltet for det lokale nummeret. Når regionsnummeret endres, utløses også `input`-hendelsen for dette feltet.
- `number()` returnerer en nummertekst med pluss og regionsnummer, uten mellomrom, parenteser og bindestreker, men med eventuelle innledende nuller. Hvis regionsnummeret er ugyldig, det lokale nummeret er tomt, det inneholder ikke-sifre, eller det totalt har mer enn 15 sifre, returneres en tom streng. Nummerreglene for de ulike regionene valideres av forretningslogikken.
- `selection()` returnerer en valgidentifikator bestående av regionkode og regionsnummer, for eksempel `CA+1`. Hvis denne verdien sendes tilbake ved ny montering, kan den brukes til å skille mellom regioner som deler regionsnummer.
- `preference()` returnerer identifikatoren for den valgte regionen. Ved automatisk utledning returneres en tom streng. Hvis denne verdien sendes tilbake ved ny montering, kan den automatiske matchingen bevares.
- `unmount()` lukker rullegardinmenyen, opphever lagringskoblingen og fjerner noden, lytterne og språkabonnementet.

## Standard regionsnummer og lokal lagring

Hvis verken startnummer eller region er angitt, leses først en post med samme navn. Hvis det ikke finnes noen post, brukes den aktuelle språkverdien `LANG` fra [$i18n](https://webc.site/zh/ui/$i18n) til å utlede en vanlig region via [country](https://webc.site/zh/ui/country). For eksempel velges +86 for `zh`, +886 for `zh-TW` og +81 for `ja`. Hvis regionen ikke finnes i listen over SMS-destinasjoner, brukes +86. Bare et tomt inndatafelt som ikke er blitt redigert, følger språkbyttet og endrer standard regionsnummer.

Lokal lagring leses og skrives ikke som standard. Etter at `setName('checkout')` er kalt, får inndatafeltet navnet `checkout`. Gjennom [storeBind](https://webc.site/zh/ui/storeBind) lagres den sist inngitte regionen, regionsnummeret og det lokale nummeret i `webc:phone:checkout`. Instanser med samme navn synkroniseres mellom den samme siden og faner med samme opphav. Uavhengige felt som mottaker og kontakt bør bruke ulike navn.

Tømming av nummeret bevarer regionsnummeret. Kall `setName('')` for å stanse synkroniseringen, men bevare den gjeldende verdien og eksisterende poster. Nummeret lagres som klar tekst i nettleseren, så funksjonen bør brukes med forsiktighet på delte enheter.

## Opphav til regionsnumrene

Regionsnumrene er samlet på grunnlag av [Alibabas internasjonale telefonkoder](https://help.aliyun.com/zh/sms/product-overview/dialing-codes) og utvidet med [Nederlandsk-Karibias regionsnummer +599](https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-OB.1190-2020-OAS-PDF-E.pdf#page=26) fra [listen over SMS-destinasjoner](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland). Listen lagres lokalt, men den faktiske tilgjengeligheten for sending avhenger av hvilke SMS-tjenester som er aktivert.
