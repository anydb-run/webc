# Flytande etikett-inntastingsfelt med flytande glas

Implementert med reint CSS. Når det ikkje er noko skrive, står etiketten sentrert og fungerer som plasshaldar. Når feltet får fokus eller alt inneheld tekst, blir etiketten glatt skalert ned og flytta opp til toppen. Det blir òg eksportert ein lett monteringsfunksjon som oppdaterer etikett og hjelpetekst på staden ved språkskifte, utan å miste innhaldet eller fokuset.

## Viktige punkt ved integrering

Montering krev berre ein container. Som standard blir det generert ein tom tekstboks. `init(label, hint?)` set inn flytande etikett og fokuspåminning på éin gong, medan inndataverdi, obligatorisk felt og deaktivert status blir styrde direkte via den opphavlege inndata-boksen. Kall `unmount()` før skjemaet blir fjerna.

For passord kan du bruke [InputPassword](https://webc.site/zh/ui/InputPassword), og for verifiseringskodar kan du bruke [InputCode](https://webc.site/zh/ui/InputCode). Både passordboksar og verifiseringskodboksar som er knytte til eksisterande kontoar, returnerer `[input, init, unmount]`.

## Bruksempel

```js
const [in_email, initEmail, un_email] = Input(form, '', 'email'),
  [in_pass, initPass, un_pass] = InputPassword(form),
  [in_url, initUrl, un_url] = Input(form, DEFAULT_URL, 'url', 'Sm Mono'),
  un_t = $i18n((email, pass, pass_hint, verify_url) => {
    initEmail(email)
    initPass(pass, pass_hint(8))
    initUrl(verify_url)
  })
```

Ein statisk HTML-side kan òg bruke følgjande struktur direkte for å gjenbruke CSS-stilane:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span class="LgEllipsis">Email</span>
</label>
```

## Grensesnitt og parametrar

- `Input(dom, val = '', type = 'text', cls = '')`: Monterer `<label class="Input">` i `dom` og returnerer `[ipt, init, unmount]`
- `ipt`: Det opphavlege `<input>`-elementet. Kan lese og skrive direkte til `.value` eller setje `.disabled = true`
- `init(label, hint?)` oppdaterer teksten på staden og tek vare på inndata og fokus. Dersom påminninga blir utelaten, blir den gamle påminninga fjerna, medan mellomrommet som krevst for CSS-statusbyte, blir halden att.
- `unmount()`: Avmonterer noden og ryddar opp

## Stilklassar og tilstandsbeskrivingar

- `.Input`: Standard flytande glas-inntastingsfelt med høgde på `52px`. Støttar RTL-logikkposisjonering og fokusring ved hoving
- `.Input.Sm`: Kompakt variant med høgde på `42px` og avrunda hjørne på `10px`, eigna for verktøylinjer og kombinerte formularrekkjer
- `.Input.Mono`: Innhaldet blir bytta til monospace-fonten `--font-mono`, medan etiketten held fram med vanleg skrift utan seriffar
- `.Input.Err`: Feilvalideringstilstand. Kanten, fokusringen, markøren og den flytande etiketten blir alle endra til advarselraudt
- `input:disabled`: Tek automatisk ei halvgjennomskikkeleg grå bakgrunn og ein deaktivert markør for å vise at feltet er deaktivert

## Kombinerte inndata-bokser

- `.InputStack` rekkjer opp skjemakontrollar vertikalt, slik at feilmeldingar kjem rett under den tilhøyrande inndata-boksen. Avstanden kan endrast med `--input-gap`.
- `.InputRow` viser inndata-boksen side om side med kontrollar som landskodeveljar og verifiseringskodeknapp, medan inndata-boksen tek opp resten av breidda.
- `inputAction` blir importert som standard frå `Input/action.js` og skal brukast saman med [Btn](https://webc.site/zh/ui/Btn). `inputAction(dom, icon, value?, type?, cls?)` returnerer `{ input, init, row, button, unmount }`. Overfør ikon-klassen til knappen, og gje deretter knappen eit tilgjengeleg namn og ein klikkehandsamar. Både bryteren for vising av passord og datoveljaren nyttar denne strukturen.
- Når ein kombinasjonsrad får `.InputGroup`, blir feilmeldinga plassert heilt nedanfor raden. Landskode, verifiseringskodeknapp og bryter for vising av passord blir verande på plass.

## Feilmeldingar

Gamle meldingar blir skjulte medan det blir skrive. Innhald som allereie er skrive inn, blir kontrollert for format når fokuset blir fjerna. Tomme obligatoriske felt blir meldte ved innsending eller når `reportValidity()` blir kalla. Dersom fleire felt har feil samstundes, blir fokuset flytta tilbake til det første feilfeltet. Meldingane blir knytte til inndata-boksane med `aria-errormessage`, medan eksisterande `aria-describedby` blir halden att.

```js
const [name, label, drop] = Input(form),
  check = () => {
    const message = name.value.includes('@') ? 'Brukarnamn kan ikkje innehalde @' : ''
    inputValidity(name, message, false)
  },
  unmount = $un([$on(name, 'input', check), drop])

label('Brukarnamn')
inputRequired(name)
```

- `inputRequired(input)` set feltet som obligatorisk. Vanlege tekstbokser utan tilpassa format blokkerer òg reint mellomrom. Passord tek vare på mellomrom som brukaren har skrive inn.
- `inputValidity(input, message, show?)` oppdaterer den opphavlege valideringa med ein gong og returnerer meldinga som no vises. Overfør `false` medan det blir skrive for å utsetje visinga, og `true` i situasjonar der meldinga må visast med ein gong, til dømes ved feil filval. Når språket blir skifta, utelater du den tredje parameteren for å halde på visingsstatusen. Ei tom streng fjernar tilpassa feilmeldingar, medan den opphavlege kontrollen for obligatoriske felt og format framleis gjeld.
- `Input` knytar meldingar automatisk. For sjølvstendige opphavlege kontrollar kan du kalle `const unbind = inputFeedback(input)` etter montering, til dømes for filveljaren til profilbilete. Kall `unbind()` før kontrollen blir fjerna.
- Resultat som blir avgjort av fleire felt saman, kan opprettast med `errorBox('EditError')` som ein meldingsnode på skemånivå. Skjemaet skriv inn teksten når det mislykkast, og tømmer han når brukaren skriv på nytt eller prøver igjen. Nettverksfeil og feil ved lagring endrar ikkje den opphavlege valideringsstatusen til felta.
