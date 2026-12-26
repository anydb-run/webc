# Inputfelt med flydende etiket i flydende glas

Et flydende-etiket-inputfelt implementeret udelukkende med CSS. Når der ikke er indtastet noget, er etiketten centreret og fungerer som pladsholder; ved fokus eller indhold skalerer den glat og flyttes op som en øverste etiket. Derudover eksporteres en letvægtsmonteringsfunktion, der opdaterer etiket og vejledning på stedet ved sprogskift uden at miste inputindhold eller fokus.

## Nøglepunkter for integration

Montering kræver kun en container. En tom tekstboks genereres standardmæssigt. `init(label, hint?)` indstiller det flydende label og fokusbeskeden på én gang. Indtastningsværdi, obligatorisk tilstand og deaktivering styres direkte via den native inputboks. Kald `unmount()` inden formularen fjernes.

Adgangskodefelter kan bruge [InputPassword](https://webc.site/zh/ui/InputPassword), og bekræftelseskodefelter kan bruge [InputCode](https://webc.site/zh/ui/InputCode). Både adgangskodebokse og bekræftelseskodebokse knyttet til eksisterende konti returnerer `[input, init, unmount]`.

## Brugseksempel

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

En statisk HTML-side kan også direkte indeholde følgende struktur for at genbruge de rene CSS-stile:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span class="LgEllipsis">Email</span>
</label>
```

## Grænseflader og parametre

- `Input(dom, val = '', type = 'text', cls = '')`: Monterer `<label class="Input">` i `dom` og returnerer `[ipt, init, unmount]`
- `ipt`: Det oprindelige `<input>`-element, som kan læses/skrives direkte via `.value` eller sættes til `.disabled = true`
- `init(label, hint?)` opdaterer teksten på stedet og bevarer indtastningsindholdet og fokusset. Hvis hint udelades, fjernes den tidligere hint, mens det mellemrum CSS-tilstandsskift kræver bevares.
- `unmount()`: Afinstallerer noden og rydder op

## Stilklasser og statusbeskrivelser

- `.Input`: Standardinputfelt med flydende glas-etiketteffekt og en højde på `52px`. Understøtter RTL-logisk positionering og fokusglød ved svæven
- `.Input.Sm`: Kompakt version med en højde på `42px` og afrundede hjørner på `10px`. Velegnet til værktøjslinjer og kombinerede formularrækker
- `.Input.Mono`: Skifter inputindholdet til monospace-fonten `--font-mono`, mens etiketten fortsat anvender en almindelig sans-serif-font
- `.Input.Err`: Fejlvalideringsstatus. Ramme, fokusglød, markør og flydende etiket skifter alle til advarselrødt
- `input:disabled`: Viser automatisk en gennemsigtig grå baggrund og en deaktiveret markør i den deaktiverede tilstand

## Kombinerede inputbokse

- `.InputStack` opstiller formularfelter lodret, så fejlbeskeder vises umiddelbart under den tilhørende inputboks. Afstanden kan ændres med `--input-gap`.
- `.InputRow` placerer inputboksen sidelæns med felter som landskodevælger og bekræftelseskodeknap, hvor inputboksen optager den resterende bredde.
- `inputAction` importeres standardmæssigt fra `Input/action.js` og bruges sammen med [Btn](https://webc.site/zh/ui/Btn). `inputAction(dom, icon, value?, type?, cls?)` returnerer `{ input, init, row, button, unmount }`. Angiv knapens ikonklasse, og indstil herefter tilgængelighedsnavn og klikadfærd for knappen. Adgangskodevisningsskift og datovælger deler denne struktur.
- Når en kombineret række forsynes med `.InputGroup`, placeres fejlbeskeden under hele rækken. Landskode, bekræftelseskodeknap og adgangskodevisningsskift forbliver på deres oprindelige pladser.

## Fejlbeskeder

Under indtastning skjules den gamle besked. Indtastet indhold kontrolleres for format ved tab af fokus. Tomme obligatoriske felter vises med besked ved afsendelse eller kald af `reportValidity()`. Når flere felter fejler samtidigt, flyttes fokusset tilbage til det første fejlfelt. Beskeden knyttes til inputboksen via `aria-errormessage`, mens den eksisterende `aria-describedby` bevares.

```js
const [name, label, drop] = Input(form),
  check = () => {
    const message = name.value.includes('@') ? 'Brugernavnet må ikke indeholde @' : ''
    inputValidity(name, message, false)
  },
  unmount = $un([$on(name, 'input', check), drop])

label('Brugernavn')
inputRequired(name)
```

- `inputRequired(input)` indstiller feltet som obligatorisk. Hvis en almindelig tekstboks ikke har et brugerdefineret format, blokeres også indhold der udelukkende består af mellemrum. Adgangskoder bevarer de mellemrum brugeren har indtastet.
- `inputValidity(input, message, show?)` opdaterer straks den native validering og returnerer den aktuelt viste besked. Ved indtastning overføres `false` for at udskyde visningen, og i situationer der kræver øjeblikkelig besked, f.eks. valg af forkert fil, overføres `true`. Ved sprogskift udelades den tredje parameter for at bevare visningstilstanden. En tom streng fjerner den brugerdefinerede fejl, mens native validering for obligatoriske felter og format fortsat gælder.
- `Input` knytter automatisk beskeder. Separate native felter kan efter montering kalde `const unbind = inputFeedback(input)`, f.eks. en filvælger til profilbillede. Kald `unbind()` inden feltet fjernes.
- Resultater bestemt af flere felter kan oprettes som formularniveau-beskednode via `errorBox('EditError')`. Formularen skriver tekst ind i noden ved fejl, og den tømmes ved ny indtastning eller genforsøg. Netværksfejl og fejl ved gemning ændrer ikke feltets native validering.
