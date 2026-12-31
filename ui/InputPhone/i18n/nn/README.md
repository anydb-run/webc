# Inntastingsfelt for mobilnummer med søkbar land- eller regionsnummer

Bruk [SelectSearch](https://webc.site/zh/ui/SelectSearch) til å filtrere etter landsnummer, regionnamn på det gjeldande språket, engelsk namn eller tostavs regionkode. Bruk piltastane opp og ned for å velje, Enter for å stadfeste, Esc for å avbryte. Du kan òg lime inn eit komplett nummer med pluss i mobilnummerfeltet.

```js
const phone = InputPhone(form)
phone.init('Mobilnummer')
phone.setName('checkout')
```

```js
const { input, init, number, selection, unmount } = InputPhone(
  form, '+14165550123', 'CA+1'
)
init('Mobilnummer', '4165550123')
input.required = true
// Send number() when the form is submitted.
```

- Den tredje parameteren i `InputPhone(dom, value = '', selected = '')` spesifiserer region og landsnummer. Startverdien kan vere eit lokalt nummer eller eit komplett nummer som byrjar med +. Eit komplett nummer blir delt opp etter det lengste landsnummeret.
- `init(label, hint?)` oppdaterer merkelappen og tipset for mobilnummeret på staden. Når språket i grensesnittet blir bytt, blir regionnamna oppdaterte via `Intl.DisplayNames` i nettlesaren.
- `input` er inntastingsfeltet for det lokale nummeret. Når landsnummeret blir bytt, blir òg `input`-hendelsen i dette feltet utløyst.
- `number()` returnerer ein numerstreng med pluss og landsnummer, utan mellomrom, parentesar og bindestrekar, men med leiande nuller. Dersom landsnummeret er ugyldig, det lokale nummeret er tomt, det inneheld ikkje-siffer eller det totalt er meir enn 15 siffer, blir ei tom streng returnert. Nummernoreglane i dei ulike regiona blir validerte av forretningsparten.
- `selection()` returnerer ein validentifikator som består av regionkode og landsnummer, til dømes `CA+1`. Dersom denne verdien blir send tilbake ved ny montering, kan ein skilje mellom regionar som delar same landsnummer.
- `preference()` returnerer identifikatoren for den valde regionen, og ei tom streng ved automatisk utleiing. Dersom denne verdien blir send tilbake ved ny montering, kan den automatiske samsvaringa haldast ved lag.
- `unmount()` lukkar nedtrekksmenyen, opphevar lagringskoplinga og fjernar noden, lyttarane og språkabonnementet.

## Standardlandsnummer og lokal lagring

Når verken startnummer eller region er spesifisert, blir det først prøvd å lese ei post med same namn. Dersom det ikkje finst noka post, blir `LANG`-språket frå [$i18n](https://webc.site/zh/ui/$i18n) brukt til å utleie vanlege regionar via [country](https://webc.site/zh/ui/country). Til dømes blir +86 valt for `zh`, +886 for `zh-TW` og +81 for `ja`. Dersom regionen ikkje finst i SMS-lista, blir +86 brukt. Berre eit tomt inntastingsfelt som ikkje har blitt redigert, følgjer språkbytet og skiftar standardlandsnummeret.

Standardinnstillinga er å ikkje lese frå eller skrive til lokal lagring. Etter at `setName('checkout')` er kalla, får inntastingsfeltet namnet `checkout`, og [storeBind](https://webc.site/zh/ui/storeBind) lagrar den siste innskrivne regionen, landsnummeret og det lokale nummeret i `webc:phone:checkout`. Instansar med same namn blir synkroniserte mellom same side og flikar med same opphav. Uavhengige felt som mottakar og kontaktar bør bruke ulike namn.

Å tømme nummeret held landsnummeret att. Kall `setName('')` for å stanse synkroniseringa, men hald den gjeldande verdien og eksisterande poster att. Nummeret blir lagra som klar tekst i nettlesaren, så funksjonen bør aktiverast med varsamheit på delte einingar.

## Opphav til landsnumra

Landsnumra er samla inn på grunnlag av [Aliyun internasjonale telefonkodar](https://help.aliyun.com/zh/sms/product-overview/dialing-codes) og utvida med [landsnummer for Dei nederlandske Karibia +599](https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-OB.1190-2020-OAS-PDF-E.pdf#page=26) frå [lista over SMS-destinasjonar](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland). Lista blir lagra lokalt, men det faktiske området som kan sendast til, er avhengig av kva SMS-tjenester som er aktiverte.
