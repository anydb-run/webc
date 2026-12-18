# Inputfelt med flydende etiket i flydende glas

Et flydende-etiket-inputfelt implementeret udelukkende med CSS. Når der ikke er indtastet noget, er etiketten centreret og fungerer som pladsholder; ved fokus eller indhold skalerer den glat og flyttes op som en øverste etiket. Derudover eksporteres en letvægtsmonteringsfunktion, der opdaterer etiket og vejledning på stedet ved sprogskift uden at miste inputindhold eller fokus.

## Brugseksempel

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

En statisk HTML-side kan også direkte indeholde følgende struktur for at genbruge de rene CSS-stile:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span>Email</span>
</label>
```

## Grænseflader og parametre

- `Input(dom, val = '', type = 'text', cls = '')`: Monterer `<label class="Input">` i `dom` og returnerer `[ipt, set, unmount]`
- `ipt`: Det oprindelige `<input>`-element, som kan læses/skrives direkte via `.value` eller sættes til `.disabled = true`
- `set(label, hint?)`: Opdaterer den flydende etiket på stedet; hvis `hint` angives, opdateres den sekundære fokusvejledning samtidig (hvis den ikke angives eller er tom, bevares `' '` automatisk for at udløse CSS-statusskiftet)
- `unmount()`: Afinstallerer noden og rydder op

## Stilklasser og statusbeskrivelser

- `.Input`: Standardinputfelt med flydende glas-etiketteffekt og en højde på `52px`. Understøtter RTL-logisk positionering og fokusglød ved svæven
- `.Input.Sm`: Kompakt version med en højde på `42px` og afrundede hjørner på `10px`. Velegnet til værktøjslinjer og kombinerede formularrækker
- `.Input.Mono`: Skifter inputindholdet til monospace-fonten `--font-mono`, mens etiketten fortsat anvender en almindelig sans-serif-font
- `.Input.Err`: Fejlvalideringsstatus. Ramme, fokusglød, markør og flydende etiket skifter alle til advarselrødt
- `input:disabled`: Viser automatisk en gennemsigtig grå baggrund og en deaktiveret markør i den deaktiverede tilstand
