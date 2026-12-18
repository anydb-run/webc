# Flytande etikett-inntastingsfelt med flytande glas

Implementert med reint CSS. Når det ikkje er noko skrive, står etiketten sentrert og fungerer som plasshaldar. Når feltet får fokus eller alt inneheld tekst, blir etiketten glatt skalert ned og flytta opp til toppen. Det blir òg eksportert ein lett monteringsfunksjon som oppdaterer etikett og hjelpetekst på staden ved språkskifte, utan å miste innhaldet eller fokuset.

## Bruksempel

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

Ein statisk HTML-side kan òg bruke følgjande struktur direkte for å gjenbruke CSS-stilane:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span>Email</span>
</label>
```

## Grensesnitt og parametrar

- `Input(dom, val = '', type = 'text', cls = '')`: Monterer `<label class="Input">` i `dom` og returnerer `[ipt, set, unmount]`
- `ipt`: Det opphavlege `<input>`-elementet. Kan lese og skrive direkte til `.value` eller setje `.disabled = true`
- `set(label, hint?)`: Oppdaterer teksten på den flytande etiketten på staden; ved overføring av `hint` blir den sekundære fokushjelpen oppdatert (ved manglande eller tom verdi vert `' '` automatisk brukt for å utløse CSS-tilstandsveksling)
- `unmount()`: Avmonterer noden og ryddar opp

## Stilklassar og tilstandsbeskrivingar

- `.Input`: Standard flytande glas-inntastingsfelt med høgde på `52px`. Støttar RTL-logikkposisjonering og fokusring ved hoving
- `.Input.Sm`: Kompakt variant med høgde på `42px` og avrunda hjørne på `10px`, eigna for verktøylinjer og kombinerte formularrekkjer
- `.Input.Mono`: Innhaldet blir bytta til monospace-fonten `--font-mono`, medan etiketten held fram med vanleg skrift utan seriffar
- `.Input.Err`: Feilvalideringstilstand. Kanten, fokusringen, markøren og den flytande etiketten blir alle endra til advarselraudt
- `input:disabled`: Tek automatisk ei halvgjennomskikkeleg grå bakgrunn og ein deaktivert markør for å vise at feltet er deaktivert
