# Glassinmatingsboks med flytende etikett

En inmatingsboks med flytende etikett implementert utelukkende med CSS. Når feltet er tomt, er etiketten sentrert og fungerer som en plassholder. Ved fokus eller eksisterende innhold skaleres etiketten jevnt og flyttes opp som en øvre etikett. En lettvektsmonteringsfunksjon eksporteres samtidig, slik at etiketter og veiledningstekst oppdateres på stedet ved språkskifte uten at inndata eller fokus tapes.

## Viktige punkter for integrasjon

Montering krever bare en container. Standard genereres en tom tekstboks. `init(label, hint?)` setter flytende etikett og fokusbeskrivelse på én gang. Inndataverdi, obligatorisk felt og deaktivert status styres direkte via den native inndata-boksen. Kall `unmount()` før skjemaet fjernes.

For passord kan [InputPassword](https://webc.site/zh/ui/InputPassword) brukes, og for verifiseringskoder kan [InputCode](https://webc.site/zh/ui/InputCode) brukes. Både passordboksen og verifiseringskodboksen som er knyttet til en eksisterende konto, returnerer `[input, init, unmount]`.

## Brukseksempel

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

I en statisk HTML-side kan du også skrive strukturen nedenfor direkte for å gjenbruke den rene CSS-stilen:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span class="LgEllipsis">Email</span>
</label>
```

## Grensesnitt og parametere

- `Input(dom, val = '', type = 'text', cls = '')`: Monterer `<label class="Input">` i `dom` og returnerer `[ipt, init, unmount]`
- `ipt`: Det opprinnelige `<input>`-elementet. Du kan lese/skrive direkte til `.value` eller angi `.disabled = true`
- `init(label, hint?)` oppdaterer teksten på stedet og bevarer inndataene og fokuset. Hvis beskrivelsen utelates, fjernes den gamle beskrivelsen, men mellomrommet som kreves for CSS-statusbytting, beholdes.
- `unmount()`: Avmonterer noden og rydder opp

## Stilklasser og tilstandsbeskrivelser

- `.Input`: Standardinmatingsboks med flytende glasstil og `52px` høyde. Støtter RTL-logisk posisjonering og fokusgløde ved svev
- `.Input.Sm`: Kompakt variant med `42px` høyde og `10px` runde hjørner, egnet for verktøylinjer og kombinerte formularrader
- `.Input.Mono`: Skifter inndata til monospace-fonten `--font-mono`, mens etiketten beholder vanlig skrifttype uten seriffer
- `.Input.Err`: Feilvalideringstilstand. Ramme, fokusgløde, markør og flytende etikett skifter alle til advarselrødt
- `input:disabled`: Viser automatisk en halvtransparent grå bakgrunn og en deaktivert markør

## Kombinerte inndatafelter

- `.InputStack` stiller skjemaelementene vertikalt, slik at feilmeldingen vises rett under den tilhørende inndata-boksen. Avstanden kan endres med `--input-gap`.
- `.InputRow` plasserer inndata-boksen side om side med elementer som landskodevelger og verifiseringskodeknapp, der inndata-boksen tar opp resten av bredden.
- `inputAction` importeres som standard fra `Input/action.js` og brukes sammen med [Btn](https://webc.site/zh/ui/Btn). `inputAction(dom, icon, value?, type?, cls?)` returnerer `{ input, init, row, button, unmount }`. Angi ikon-klassen for knappen, og sett deretter tilgjengelighetsnavn og klikkehendelse for knappen. Både passordvisningsbryteren og datovælgeren bruker denne strukturen.
- Når en kombinert rad får `.InputGroup`, plasseres feilmeldingen under hele raden. Landskode, verifiseringskodeknapp og passordvisningsbryter blir værende på plass.

## Feilmeldinger

Skjul den gamle meldingen mens det skrives. Innhold som allerede er fylt ut, valideres mot formatet når fokuset forsvinner. Tomme obligatoriske felter vises ved innsending eller når `reportValidity()` kalles. Hvis flere felter feiler samtidig, flyttes fokuset tilbake til det første feilfeltet. Meldingen knyttes til inndata-boksen via `aria-errormessage`, mens eksisterende `aria-describedby` beholdes.

```js
const [name, label, drop] = Input(form),
  check = () => {
    const message = name.value.includes('@') ? 'Brukernavnet kan ikke inneholde @' : ''
    inputValidity(name, message, false)
  },
  unmount = $un([$on(name, 'input', check), drop])

label('Brukernavn')
inputRequired(name)
```

- `inputRequired(input)` angir at feltet er obligatorisk. Vanlige tekstbokser blokkerer også rent mellomrom når det ikke finnes noe tilpasset format. Passord bevarer mellomrom som brukeren har skrevet inn.
- `inputValidity(input, message, show?)` oppdaterer umiddelbart den native valideringen og returnerer den meldingen som vises. Angi `false` under inntasting for å utsette visningen, og `true` i situasjoner der det må vises en umiddelbar melding, for eksempel ved feil filvalg. Når språk skiftes, utelates den tredje parameteren for å bevare visningsstatusen. En tom streng fjerner den tilpassede feilmeldingen, mens den native valideringen for obligatoriske felter og format fortsatt gjelder.
- `Input` knytter automatisk til meldingen. For uavhengige native kontroller kan `const unbind = inputFeedback(input)` kalles etter montering, for eksempel for filvelgeren til profilbilde. Kall `unbind()` før den fjernes.
- Resultater som bestemmes av flere felter, kan opprettes med `errorBox('EditError')` som en meldingsnode på skjemanivå. Skjemaet skriver teksten inn i den ved feil, og tømmer den når brukeren skriver på nytt eller prøver igjen. Nettverksfeil og lagringsfeil endrer ikke feltets native gyldighetsstatus.
