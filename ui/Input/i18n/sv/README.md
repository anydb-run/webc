# Inmatningsfält med flytande etikett och liquid glass-effekt

Ett inmatningsfält med flytande etikett som implementeras enbart med CSS. När inget har matats in centreras etiketten som en platshållare; vid fokus eller när innehåll finns skalas den mjukt och flyter upp till en etikett högst upp. Dessutom exporteras en lättviktsfunktion för montering som uppdaterar etiketten och tipset på plats vid språkbyte utan att förlora inmatat innehåll eller fokus.

## Användningsexempel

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

Strukturen nedan kan även skrivas direkt i en statisk HTML-sida för att återanvända de rena CSS-stilarna:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span>Email</span>
</label>
```

## Gränssnitt och parametrar

- `Input(dom, val = '', type = 'text', cls = '')`: Monterar `<label class="Input">` i `dom` och returnerar `[ipt, set, unmount]`
- `ipt`: Det nativa `<input>`-elementet, där du direkt kan läsa/skriva `.value` eller sätta `.disabled = true`
- `set(label, hint?)`: Uppdaterar den flytande etikettens text på plats; om `hint` anges uppdateras även den sekundära fokusbeskrivningen samtidigt (om den inte anges eller är tom bibehålls automatiskt `' '` för att driva CSS-tillståndsväxlingen)
- `unmount()`: Avmonterar noden och rensar upp

## Beskrivning av stilklasser och tillstånd

- `.Input`: Standardinmatningsfält med flytande glas-effekt och `52px` höjd, stödjer RTL-logisk positionering och fokusglöda vid hovring
- `.Input.Sm`: Kompakt variant med `42px` höjd och `10px` rundade hörn, lämplig för verktygsfält och kombinerade formulärrader
- `.Input.Mono`: Inmatat innehåll växlar till monotypsnittet `--font-mono`, medan etiketten behåller ett vanligt sans-serif-typsnitt
- `.Input.Err`: Felvalideringstillstånd, där ram, fokusglöda, markör och flytande etikett enhetligt växlar till varningsröd
- `input:disabled`: Visar automatiskt en halvtransparent grå bakgrund och inaktiverad markör i inaktiverat tillstånd
