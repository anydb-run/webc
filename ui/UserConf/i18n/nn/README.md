# Kombiner kontoinnstillingar etter behov

Opprett innstillingssida med `init(load)` og `push` felta i den visningsrekkjefølgja du ønskjer. Kvar instans konfigurerast uavhengig, og felt som ikkje er lagde til, blir ikkje viste. Den minste konfigurasjonen krev berre eitt felt.

```js
const settings = init(load).push(nameField(rename))
```

Når innstillingssida opnarast, blir `Load` vist først. Når dataa er klare, blir oversikta vist. Menyen og stadfestingsvindauget for sletting blir berre lasta inn når kontaktlista opnarast; medan innlastinga pågår, blir `Load` vist. Komponentane for innføring av mobilnummer, verifiseringskode, passord eller biletklyving blir berre lasta inn når redigeringssida opnarast. Du kan gå tilbake medan du ventar, og forseinka resultat vil ikkje overskrive den noverande sida.

Brytaren «Allereie har profilbilete» i demonstrasjonen blir brukt til å samanlikne inngangane for opplasting og klyving. Dersom han blir slått av og deretter på att, blir profilbiletet som vart lagra sist, gjenoppretta. Brytaren påverkar berre demonstrasjonen; ved integrasjon blir visningsstatusen avgjord av profilbileteadressa i dataa.

## Kombinerte felt

`push(...field_li)` returnerer den same monteringsfunksjonen og støttar kjedekallingar. Dersom felt blir lagde til medan sida er open, blir eksisterande innføringar og nedteljinga for verifiseringskoden haldne att.

```js
const settings = init(load)
  .push(avatarField(upload), nameField(rename))
  .push(emailField(sendEmail, saveEmail, primaryEmail, removeEmail))
  .push(phoneField(sendPhone, savePhone, primaryPhone, removePhone))
  .push(passwordField(changePassword))

const off = initAuth(accountLi, switchAccount, signout, signoutAll, forget, settings)
```

`initAuth` er `init`-funksjonen til [Auth](https://webc.site/zh/ui/Auth). Du kan òg kalle `const unmount = settings(dom, uid, onSaved, onBack)` direkte. Dersom `onBack` blir overført, blir det vist ein tilbakeknapp på startsida. Etter vellukka lagring blir den valfrie `onSaved`-funksjonen kalla for å varsle den eksterne delen om å oppdatere kontoLista. Når du forlèt sida, kallar du `unmount()`.

## Redigeringsmåtar

- Når det ikkje finst noko profilbilete, blir «Profilbilete» vist. Trykk på teksten eller pennikonet for å velje bilete direkte. Når det allereie finst eit profilbilete, opnar du [ImgCrop](https://webc.site/zh/ui/ImgCrop) ved å trykkje på biletet eller pennikonet. Der kan du klyve biletet på nytt eller byte det ut. Profilbiletet blir først oppdatert etter lagring.
- Brukarnamn blir redigert på staden med [InlineEdit](https://webc.site/zh/ui/InlineEdit). Trykk Enter for å lagre og Esc for å kansellere.
- Passord og kontaktinformasjon blir redigerte på separate sider. Når du går tilbake, blir uinnsendt innhald forkasta. Innstillingssida viser berre hovud-e-postadressa og hovudmobilnummeret.

## Les data

`load(uid, signal)` returnerer `[Brukarnamn, e-postliste, mobilnummerliste, profilbileteadresse, om passord er oppretta]`. Kvar kontaktinformasjon er ei liste med `[verdi, om han er hovudpost]`. Kvar type kontaktinformasjon kan ha éin hovudpost. Tomme listar blir representerte med `[]`, og manglande profilbilete blir representerte med ei tom streng. Passord skal ikkje returnerast.

```js
const profile = [
  'Mira',
  [['mira@example.com', true], ['work@example.com', false]],
  [['+8613900000000', true]],
  '/avatar/mira.webp',
  true
]
```

`uid` er bruker-ID-en til den raden som opna innstillingane, og kan vere ulik den noverande kontoen. Tenaren skal kontrollere innloggingsstatusen og operasjonsrettane ut frå denne ID-en. Dersom innlastinga mislykkast, kan du prøve på nytt. Når du forlèt innstillingssida, blir innlastinga avbroten, og forseinka resultat blir ignorerte.

## Lagre data

Returkallet kan anten returnere resultatet direkte eller ein Promise. Bortsett frå ved opplasting og sending av verifiseringskodar returnerer vellukka lagring `1`, avslått lagring returnerer `0`, og feil i førespurnaden blir kasta direkte. Ved feil blir den innførte informasjonen halden att. Gjenteken innsending er forboden medan lagringa pågår. Etter at vindauget er lukka eller resultatet er returnert, blir allereie sendte operasjonar fullførte, og den eksterne delen blir framleis varsla om å oppdatere.

- `rename(uid, name)` lagrar brukarnamnet med innleiande og avsluttande mellomrom fjerna. Dette svarar til visingsnamnet i kontoLista.
- `upload(uid, file)` tek imot ein klyvd PNG-fil på 512 × 512. Ved vellukka opplasting returnerer han ein synleg profilbileteadresse; ved feil returnerer han ei tom streng. Du kan tilpasse visinga av profilbiletet med `avatarField(upload, renderAvatar)`, der `renderAvatar(dom, url)` returnerer ein avmonteringsfunksjon. Profilbileteadressa må kunne lesast av eit canvas. Dersom visingsverdien er ein ressursidentifikator, kan du overføre ein tredje parameter `source(value, container)` som returnerer ei bileadresse som kan lesast.
- `avatarField(upload, renderAvatar, source, min_size)` kan bruke den fjerde parameteren til å angi den minste klyvingskanten på originalbiletet. Som standard blir biletet vist med dobbel storleik, slik at 256 pikslar blir haldne att. Dersom du bruker standardvisinga, kan du skrive `avatarField(upload, undefined, undefined, 320)`. Biletet kan ikkje lagrast dersom avkodinga mislykkast eller storleiken er for liten.
- `changePassword(uid, current, next)` endrar passordet. Når passordet blir oppretta for første gong, er `current` ei tom streng. Grensesnittet kontrollerer det nye passordet to gonger, medan tenaren validerer både det gamle og det nye passordet.

## Fleire e-postadresser og mobilnummer

Dei to typane kontaktinformasjon deler dei same operasjonane. Ved første trykk på pennikonet blir det lagd til ein ny post direkte. Dersom det allereie finst postar, opnar trykk på pennikonet ei administrasjonsliste der du kan leggje til fleire postar med plussknappen nedst. Kvar post kan redigerast. I menyen til dei andre postane kan du velje éin som hovudpost eller stadfeste sletting. For å fjerne hovudposten må du først gjere ein annan post til hovudpost.

- `send(uid, value, signal)` sender ein verifiseringskode til ei ny e-postadresse eller eit nytt mobilnummer og returnerer talet på sekund du må vente før du kan sende på nytt. Dersom sendinga mislykkast, blir det kasta ein unntaking. Når redigeringa blir kansellert, blir sendinga avbroten. Mobilnummer skal innehalde landskode, til dømes `+8613900000000`.
- `save(uid, previous, value, code)` validerer og legg til eller erstattar kontaktinformasjon. Ved tilføyging er `previous` ei tom streng, og den første posten blir automatisk hovudpost. Ved erstatning blir den opphavlege hovudstatusen halden att.
- `primary(uid, value)` gjer den oppgitte verdien til den einaste hovudposten for denne typen. Den opphavlege hovudposten blir halden att som ein vanleg post.
- `remove(uid, value)` fjernar ein post som ikkje er hovudpost.

## Utvidingar

`settings.push(customField)` legg til ein tilpassa komponent. `customField(dom, uid, profile, onSaved, open)` får overført monteringsnoden, bruker-ID-en, dei noverande dataa, ein oppdateringsreturkall og ein funksjon for å opne ei under-side. Komponeneten kan kombinere [EditRow](https://webc.site/zh/ui/EditRow). Etter vellukka lagring kallar han `onSaved?.()` og returnerer ein avmonteringsfunksjon som frigjer høyrarane og ressursane hans.

Kall `open(view)` for å gå til ei under-side. `view(body, setTitle, back)` monterer innhaldet i `body`, oppdaterer tittelen ved å kalle `setTitle(text)` og returnerer ein avmonteringsfunksjon. Når lagringa er vellukka eller blir kansellert, blir `back()` kalla. For fleire sidanivå kan du bruke `open(view, previous)` til å angi korleis den førre sida skal byggjast på nytt. Dersom denne parameteren utelètast, blir du sendt tilbake til innstillingssida.
