# Kombiner kontoinnstillinger etter behov

Opprett innstillingssiden med `init(load)` og `push` feltene i ønsket visningsrekkefølge. Hver instans konfigureres uavhengig; felt som ikke legges til, vises ikke. Minimumskonfigurasjonen krever bare ett felt.

```js
const settings = init(load).push(nameField(rename))
```

Når innstillingssiden åpnes, vises først `Load`. Når dataene er klare, vises oversikten. Menyen og bekreftelsesvinduet for sletting lastes først når kontaktlisten åpnes; `Load` vises mens innlasting pågår. Komponentene for mobilnummerinndata, verifikasjonskode, passord eller bildebeskjæring lastes først når redigeringssiden åpnes. Du kan gå tilbake mens det laster, og forsinkede resultater overskriver ikke den aktuelle siden.

Bryteren «Eksisterende profilbilde» i demonstrasjonen brukes til å sammenligne inngangene for opplasting og beskjæring. Hvis den slås av og deretter på igjen, gjenopprettes det sist lagrede profilbildet. Bryteren påvirker bare demonstrasjonen; ved integrasjon bestemmes visningsstatusen av profilbildeadressen i dataene.

## Kombinerbare felt

`push(...field_li)` returnerer den samme monteringsfunksjonen og støtter kjedeanrop. Felt som legges til mens siden er åpen bevarer eksisterende inndata og nedtellingen for verifikasjonskoden.

```js
const settings = init(load)
  .push(avatarField(upload), nameField(rename))
  .push(emailField(sendEmail, saveEmail, primaryEmail, removeEmail))
  .push(phoneField(sendPhone, savePhone, primaryPhone, removePhone))
  .push(passwordField(changePassword))

const off = initAuth(accountLi, switchAccount, signout, signoutAll, forget, settings)
```

`initAuth` er `init`-funksjonen til [Auth](https://webc.site/zh/ui/Auth). Du kan også direkte kalle `const unmount = settings(dom, uid, onSaved, onBack)`. Hvis `onBack` oppgis, vises en tilbakeknapp på startsiden. Etter vellykket lagring kalles den valgfrie `onSaved` for å varsle eksterne komponenter om å oppdatere kontolisten. Når siden forlates, kalles `unmount()`.

## Redigeringsmåter

- Når det ikke finnes noe profilbilde, vises «Profilbilde». Klikk på teksten eller pennikonoen for å velge bilde direkte. Hvis det finnes et eksisterende profilbilde, åpnes [ImgCrop](https://webc.site/zh/ui/ImgCrop) ved klikk på bildet eller pennikonoen, der du kan beskjære på nytt eller bytte bilde. Profilbildet oppdateres først etter lagring.
- Brukernavnet redigeres på stedet med [InlineEdit](https://webc.site/zh/ui/InlineEdit). Enter lagrer, Esc avbryter.
- Passord og kontaktinformasjon redigeres på egne sider. Uavsendt innhold forkastes når du går tilbake. Innstillingssiden viser bare hoved-e-postadressen og hovedmobilnummeret.

## Les data

`load(uid, signal)` returnerer `[brukernavn, e-postliste, mobilnummerliste, profilbildeadresse, om passord er oppgitt]`. Hver kontaktinformasjon er `[verdi, om den er hovedpost]`. Hver type kontaktinformasjon har én hovedpost; en tom liste angis som `[]`, og manglende profilbilde som en tom streng. Returner ikke passord.

```js
const profile = [
  'Mira',
  [['mira@example.com', true], ['work@example.com', false]],
  [['+8613900000000', true]],
  '/avatar/mira.webp',
  true
]
```

`uid` er bruker-ID-en til raden som åpnet innstillingene, og kan være forskjellig fra den aktuelle kontoen. Tjenesten bør kontrollere innloggingsstatus og operasjonsrettigheter ut fra denne ID-en. Ved innlastingsfeil kan forsøket gjentas. Når innstillingssiden forlates, avbrytes innlasting og forsinkede resultater ignoreres.

## Lagre data

Returkallet kan returnere resultatet direkte eller en Promise. Bortsett fra opplasting og sending av verifikasjonskode returneres `1` ved vellykket lagring og `0` ved avslag; feil ved anropet kaster unntak. Ved feil beholdes inndataene. Gjentatte innsendelser er forbudt mens lagring pågår. Etter at popup-vinduet returneres eller lukkes, fullføres allerede innsendte operasjoner, og eksterne komponenter varsles fortsatt om å oppdatere ved vellykket lagring.

- `rename(uid, name)` lagrer brukernavnet med innledende og avsluttende mellomrom fjernet. Dette tilsvarer visningsnavnet i kontolisten.
- `upload(uid, file)` tar imot en beskjæret PNG-fil på 512 × 512. Ved vellykket opplasting returneres en visbar profilbildeadresse; ved feil returneres en tom streng. Du kan bruke `avatarField(upload, renderAvatar)` til å tilpasse visningen av profilbildet. `renderAvatar(dom, url)` returnerer en avmonteringsfunksjon. Profilbildeadressen må kunne leses av et canvas. Hvis visningsverdien er en ressursidentifikator, kan en tredje parameter `source(value, container)` oppgis for å returnere en lesbar bildeadresse.
- Den fjerde parameteren i `avatarField(upload, renderAvatar, source, min_size)` kan angi den minste kantlengden på originalbildet som skal beskjæres. Standardvisningen er 2 ganger størrelsen, med 256 piksler bevart. Ved standardrendering kan dette skrives som `avatarField(upload, undefined, undefined, 320)`. Bildet kan ikke lagres hvis avkoding mislykkes eller størrelsen er utilstrekkelig.
- `changePassword(uid, current, next)` endrer passordet. Ved første passordoppsett er `current` en tom streng. Grensesnittet kontrollerer det nye passordet to ganger, og tjenesten validerer både gjeldende og nytt passord.

## Flere e-postadresser og mobilnumre

De to typene kontaktinformasjon bruker samme operasjonssett. Ved første klikk på pennikonoen legges en ny post direkte til. Hvis det allerede finnes poster, åpnes en administrasjonsliste ved klikk på pennikonoen, og plussknappen nederst kan brukes til å legge til flere poster. Hver post kan redigeres. Menyen for andre poster kan brukes til å angi en hovedpost eller bekrefte sletting. For å slette en hovedpost må en annen post først angis som hovedpost.

- `send(uid, value, signal)` sender en verifikasjonskode til en ny e-postadresse eller et nytt mobilnummer og returnerer antall sekunder man må vente før koden kan sendes på nytt. Feil ved sending kaster unntak. Sendingen avbrytes hvis redigeringen avbrytes. Mobilnumre skal inneholde landskode, for eksempel `+8613900000000`.
- `save(uid, previous, value, code)` validerer og legger til eller erstatter kontaktinformasjon. Ved tilføyelse er `previous` en tom streng, og den første posten blir automatisk hovedpost. Ved erstatning beholdes den opprinnelige hovedpoststatusen.
- `primary(uid, value)` angir den oppgitte verdien som den eneste hovedposten for denne typen. Den tidligere hovedposten beholdes som en vanlig post.
- `remove(uid, value)` sletter en post som ikke er hovedpost.

## Utvidelser

`settings.push(customField)` legger til en tilpasset komponent. `customField(dom, uid, profile, onSaved, open)` mottar monteringsnoden, bruker-ID-en, de aktuelle dataene, et oppdateringskall og en funksjon for å åpne en underside. Komponenten kan kombineres med [EditRow](https://webc.site/zh/ui/EditRow). Etter vellykket lagring kalles `onSaved?.()`, og funksjonen returnerer en avmonteringsfunksjon for å frigjøre egne lyttere og ressurser.

Kall `open(view)` for å åpne en underside. `view(body, setTitle, back)` monterer innhold i `body`, oppdaterer tittelen ved å kalle `setTitle(text)` og returnerer en avmonteringsfunksjon. `back()` kalles ved vellykket lagring eller avbrudd. For flere sidelayr kan `open(view, previous)` oppgis for å angi hvordan forrige side skal gjenoppbygges; hvis det utelates, returneres innstillingssiden.
