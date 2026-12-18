# Glassinmatingsboks med flytende etikett

En inmatingsboks med flytende etikett implementert utelukkende med CSS. Når feltet er tomt, er etiketten sentrert og fungerer som en plassholder. Ved fokus eller eksisterende innhold skaleres etiketten jevnt og flyttes opp som en øvre etikett. En lettvektsmonteringsfunksjon eksporteres samtidig, slik at etiketter og veiledningstekst oppdateres på stedet ved språkskifte uten at inndata eller fokus tapes.

## Brukseksempel

```js
const [in_email, setEmail, un_email] = Input(form, '', 'email'),
  [in_pass, setPass, un_pass] = Input(form, '', 'password'),
  [in_url, setUrl, un_url] = Input(form, DEFAULT_URL, 'url', 'Sm Mono'),
  un_t = $i18n((email, pass, pass_hint, verify_url) => {
    setEmail(email)
    setPass(pass, pass_hint(8))
    setUrl(verify_url)
  })
```

I en statisk HTML-side kan du også skrive strukturen nedenfor direkte for å gjenbruke den rene CSS-stilen:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span>Email</span>
</label>
```

## Grensesnitt og parametere

- `Input(dom, val = '', type = 'text', cls = '')`: Monterer `<label class="Input">` i `dom` og returnerer `[ipt, set, unmount]`
- `ipt`: Det opprinnelige `<input>`-elementet. Du kan lese/skrive direkte til `.value` eller angi `.disabled = true`
- `set(label, hint?)`: Oppdaterer den flytende etiketten på stedet. Hvis `hint` oppgis, oppdateres også den sekundære veiledningen ved fokus (hvis den utelates eller er tom, beholdes `' '` automatisk for å utløse tilstandsbyttet i CSS)
- `unmount()`: Avmonterer noden og rydder opp

## Stilklasser og tilstandsbeskrivelser

- `.Input`: Standardinmatingsboks med flytende glasstil og `52px` høyde. Støtter RTL-logisk posisjonering og fokusgløde ved svev
- `.Input.Sm`: Kompakt variant med `42px` høyde og `10px` runde hjørner, egnet for verktøylinjer og kombinerte formularrader
- `.Input.Mono`: Skifter inndata til monospace-fonten `--font-mono`, mens etiketten beholder vanlig skrifttype uten seriffer
- `.Input.Err`: Feilvalideringstilstand. Ramme, fokusgløde, markør og flytende etikett skifter alle til advarselrødt
- `input:disabled`: Viser automatisk en halvtransparent grå bakgrunn og en deaktivert markør
