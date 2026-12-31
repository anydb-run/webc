# Saml kontoindstillinger efter behov

Brug `init(load)` til at oprette indstillingssiden, og `push` felter i visningsrækkefølgen. Hver instance konfigureres uafhængigt; felter der ikke er tilføjet, vises ikke. En minimal konfiguration kræver kun ét felt.

```js
const settings = init(load).push(nameField(rename))
```

Når indstillingssiden åbnes, vises først `Load`, og når profilden er klar, vises et overblik. Menuen og sletbekræftelsesdialogen indlæses først, når kontaktopgørelsen åbnes – `Load` vises under indlæsning. Når man går ind på en redigeringsside, indlæses den tilsvarende mobilnummerindtastning, verificeringskode, adgangskode eller billedbeskæring. Under ventetiden kan man gå tilbage; forsinkede resultater overskrives ikke den aktuelle side.

Kontrollen "eksisterende avatar" i demonstrationen bruges til at sammenligne upload og beskæring som to adgange. Slukkes den og tændes igen, genindlæses den seneste gemte avatar. Kontrollen påvirker kun demonstrationen; ved integration bestemmer avatar-URL'en i profilen den viste tilstand.

## Kombinerede felter

`push(...field_li)` returnerer samme mount-funktion og understøtter kædeopkald. Felter der tilføjes, mens siden er åben, bevarer eksisterende input og nedtælling for verificeringskode.

```js
const settings = init(load)
  .push(avatarField(upload), nameField(rename))
  .push(emailField(sendEmail, saveEmail, primaryEmail, removeEmail))
  .push(phoneField(sendPhone, savePhone, primaryPhone, removePhone))
  .push(passwordField(changePassword))

const off = initAuth(accountLi, switchAccount, signout, signoutAll, forget, settings)
```

`initAuth` er `init` for [Auth](https://webc.site/zh/ui/Auth). Det kan også kaldes direkte: `const unmount = settings(dom, uid, onSaved, onBack)`. Hvis `onBack` overgives, vises en tilbageknap på hovedsiden. Efter vellykket gemning kaldes den valgfri `onSaved` for at meddele den eksterne kontekst om at opdatere kontoopgørelsen. Når man forlader siden, kaldes `unmount()`.

## Redigeringsmetode

- Uden avatar vises "avatar"; klik på teksten eller blyanten for direkte at vælge et billede. Med en eksisterende avatar klikkes på billedet eller blyanten for at gå til [ImgCrop](https://webc.site/zh/ui/ImgCrop), hvorfra billedet kan beskæres eller udskiftes. Avatar opdateres først efter gemning.
- Brugernavnet redigeres på stedet med [InlineEdit](https://webc.site/zh/ui/InlineEdit). Enter gemmer, Esc annullerer.
- Adgangskode og kontaktoplysninger redigeres på separate sider. Udfyldt men ikke sendt indhold kasseres ved at gå tilbage. Hovedindstillingssiden viser kun primær e-mailadresse og primært mobilnummer.

## Læsning af profildata

`load(uid, signal)` returnerer `[brugernavn, e-mailadresse-liste, mobilnummer-liste, avatar-URL, om der er sat adgangskode]`. Hver kontaktoplysning er `[værdi, om den er primær]`. Hver kontakttype har ét primært poster; tomme lister skrives `[]`, og fravær af avatar som tom streng. Adgangskode skal ikke returneres.

```js
const profile = [
  'Mira',
  [['mira@example.com', true], ['work@example.com', false]],
  [['+8613900000000', true]],
  '/avatar/mira.webp',
  true
]
```

`uid` er bruger-ID'et for den række, hvor indstillingerne blev åbnet, og kan adskille sig fra den aktuelle konto. Serveren skal verificere loggetilstand og rettigheder baseret på dette ID. Ved indlæsningsfejl kan der forsøges igen; når man forlader indstillingssiden, annulleres indlæsningen, og forsinkede resultater ignoreres.

## Gem profil

Kaldet tilbage kan returnere resultatet direkte eller returnere en Promise. Med undtagelse af upload og afsendelse af bekræftelseskode returneres `1` ved vellykket gemning, `0` ved afvisning, undtagelser i anmodninger kastes ud direkte. Ved fejl bevares indgangen. Gentagende indsendelser under gemning er forbudt. Efter return eller lukning af dialogen fortsætter de indsendte handlinger med at udføres, og ved succes udløses stadig ekstern opdatering.

- `rename(uid, name)` gemmer brugernavnet med spændrum for og efter fjernet, svarende til displaynavnet i kontolisten.
- `upload(uid, file)` modtager en beskåret 512 × 512 PNG-fil. Ved succes returneres en visningsbar avataradresse, ved fejl returneres en tom streng. `avatarField(upload, renderAvatar)` kan bruges til at tilpasse avatarvisningen. `renderAvatar(dom, url)` returnerer en frakoblingsfunktion. Avataradressen skal kunne læses af canvas. Hvis displayværdien er en ressourceidentifikation, kan en tredje parameter `source(value, container)` overleveres for at returnere en læsbar billedadresse.
- Den fjerde parameter i `avatarField(upload, renderAvatar, source, min_size)` angiver den mindste beskæringsside i det oprindelige billede. Standarden bevarer 256 pixel ved 2× visning. Ved standardrendering kan det skrives som `avatarField(upload, undefined, undefined, 320)`. Ved fejl i billeddekoding eller utilstrækkelig størrelse kan der ikke gemmes.
- `changePassword(uid, current, next)` ændrer adgangskode. Ved første opsætning af adgangskode er `current` en tom streng. Grænsefladen krydssætter den nye adgangskode to gange, og serveren validerer den aktuelle og den nye adgangskode.

## Flere e-mails og telefonnumre

De to typer kontaktoplysninger deler samme sæt handlinger. Første klik på blyanten tilføjer direkte. Når der allerede er poster, fører et klik på blyanten til administrationslisten, hvor plusknappen nederst kan bruges til at tilføje flere. Hver kan redigeres. Menuen for de øvrige poster kan angive primær eller bekræfte fjernelse. For at fjerne den primære post sættes først en anden som primær.

- `send(uid, value, signal)` sender en bekræftelseskode til en ny e-mail eller et nyt telefonnummer og returnerer antal ventesekunder før gensendelse. Ved fejl i afsendelsen kastes der en undtagelse. Ved afbrydelse af redigering afbrydes afsendelsen. Telefonnumre inkluderer internationalt rutenummer, f.eks. `+8613900000000`.
- `save(uid, previous, value, code)` validerer og tilføjer eller erstatter kontaktinformation. Ved tilføjelse er `previous` en tom streng, og den første post bliver automatisk primær. Ved erstatning bevares den oprindelige primærstatus.
- `primary(uid, value)` gør den angivne værdi til den eneste primære post af den pågældende type. Den tidligere primære post bevares som almindelig post.
- `remove(uid, value)` fjerner en ikke-primær post.

## Udvidelse

`settings.push(customField)` tilføjer en tilpasset komponent. `customField(dom, uid, profile, onSaved, open)` modtager monteringsnode, bruger-ID, nuværende profil, opdateringskald tilbage og funktion til at åbne undersiden. Komponenten kan kombinere [EditRow](https://webc.site/zh/ui/EditRow), kalder `onSaved?.()` efter vellykket gemning, og returnerer en frakoblingsfunktion for at frigøre dens egne lyttere og ressourcer.

Kal `open(view)` for at gå til undersiden. `view(body, setTitle, back)` monterer indholdet i `body`, kalder `setTitle(text)` for at opdatere titlen, og returnerer en frakoblingsfunktion. Kal `back()` ved vellykket gemning eller afbrydelse. Til flerniveausider kan `open(view, previous)` bruges til at angive, hvordan forrige side genopbygges; ved udeladelse returneres til indstillingssiden.
