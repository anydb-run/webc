# Inmatningsfält med flytande etikett och liquid glass-effekt

Ett inmatningsfält med flytande etikett som implementeras enbart med CSS. När inget har matats in centreras etiketten som en platshållare; vid fokus eller när innehåll finns skalas den mjukt och flyter upp till en etikett högst upp. Dessutom exporteras en lättviktsfunktion för montering som uppdaterar etiketten och tipset på plats vid språkbyte utan att förlora inmatat innehåll eller fokus.

## Viktiga punkter för anslutning

Montering kräver endast en container. Standardmässigt genereras en tom textruta. `init(label, hint?)` ställer in både flytande etikett och fokusförslag i ett svep. Indatavärde, obligatoriskt fält och inaktiverat tillstånd styrs direkt via den ursprungliga inmatningsrutan. Anropa `unmount()` innan formuläret tas bort.

För lösenord kan [InputPassword](https://webc.site/zh/ui/InputPassword) användas, och för verifieringskoder kan [InputCode](https://webc.site/zh/ui/InputCode) användas. Både lösenordsrutor och verifieringskoder som är kopplade till befintliga konton returnerar `[input, init, unmount]`.

## Användningsexempel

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

Strukturen nedan kan även skrivas direkt i en statisk HTML-sida för att återanvända de rena CSS-stilarna:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span class="LgEllipsis">Email</span>
</label>
```

## Gränssnitt och parametrar

- `Input(dom, val = '', type = 'text', cls = '')`: Monterar `<label class="Input">` i `dom` och returnerar `[ipt, init, unmount]`
- `ipt`: Det nativa `<input>`-elementet, där du direkt kan läsa/skriva `.value` eller sätta `.disabled = true`
- `init(label, hint?)` uppdaterar texten på plats och behåller inmatningsinnehåll och fokus. Om förslaget utelämnas tas det gamla förslaget bort, men mellanslag som krävs för CSS-tillståndsbyten behålls.
- `unmount()`: Avmonterar noden och rensar upp

## Beskrivning av stilklasser och tillstånd

- `.Input`: Standardinmatningsfält med flytande glas-effekt och `52px` höjd, stödjer RTL-logisk positionering och fokusglöda vid hovring
- `.Input.Sm`: Kompakt variant med `42px` höjd och `10px` rundade hörn, lämplig för verktygsfält och kombinerade formulärrader
- `.Input.Mono`: Inmatat innehåll växlar till monotypsnittet `--font-mono`, medan etiketten behåller ett vanligt sans-serif-typsnitt
- `.Input.Err`: Felvalideringstillstånd, där ram, fokusglöda, markör och flytande etikett enhetligt växlar till varningsröd
- `input:disabled`: Visar automatiskt en halvtransparent grå bakgrund och inaktiverad markör i inaktiverat tillstånd

## Kombinerade inmatningsrutor

- `.InputStack` arrangerar formulärkontroller vertikalt så att felmeddelanden placeras direkt under motsvarande inmatningsruta. Avståndet kan ändras med `--input-gap`.
- `.InputRow` placerar inmatningsrutan sida vid sida med kontroller som landskodsväljare och verifieringskodsknappar, där inmatningsrutan tar upp återstående bredd.
- Importera `inputAction` som standard från `Input/action.js` och använd den tillsammans med [Btn](https://webc.site/zh/ui/Btn). `inputAction(dom, icon, value?, type?, cls?)` returnerar `{ input, init, row, button, unmount }`. Skicka med ikonklassnamnet för knappen och ange sedan tillgänglighetsnamn och klickbeteende för knappen. Både lösenordsvisningsväxlare och datumväljare använder samma struktur.
- När en kombinerad rad förses med `.InputGroup` placeras felmeddelandet under hela raden. Landskod, verifieringskodsknapp och lösenordsvisningsväxlare stannar kvar på sina platser.

## Felmeddelanden

Dolda gamla meddelanden under inmatning. Befintligt ifyllt innehåll kontrolleras mot formatet när fokus lämnas. Tomma obligatoriska fält visas med meddelande vid inskickning eller när `reportValidity()` anropas. Om flera fält har fel samtidigt flyttas fokus tillbaka till det första felaktiga fältet. Meddelandet kopplas till inmatningsrutan via `aria-errormessage` och befintligt `aria-describedby` behålls.

```js
const [name, label, drop] = Input(form),
  check = () => {
    const message = name.value.includes('@') ? 'Användarnamn får inte innehålla @' : ''
    inputValidity(name, message, false)
  },
  unmount = $un([$on(name, 'input', check), drop])

label('Användarnamn')
inputRequired(name)
```

- `inputRequired(input)` ställer in fältet som obligatoriskt. För vanliga textrutor utan anpassat format blockeras även helt blankt innehåll. Lösenord behåller mellanslag som användaren har angett.
- `inputValidity(input, message, show?)` uppdaterar omedelbart den ursprungliga valideringen och returnerar det för närvarande visade meddelandet. Skicka `false` under inmatning för att skjuta upp visningen; skicka `true` i situationer där omedelbart meddelande krävs, till exempel vid felaktigt filval. När språk byts utelämna den tredje parametern för att behålla visningstillståndet. En tom sträng tar bort anpassade fel, medan den ursprungliga valideringen för obligatoriska fält och format fortsätter att gälla.
- `Input` kopplar automatiskt meddelanden. För fristående ursprungliga kontroller kan `const unbind = inputFeedback(input)` anropas efter montering, till exempel för filväljare för profilbilder. Anropa `unbind()` innan kontrollen tas bort.
- Resultat som bestäms gemensamt av flera fält kan hanteras med `errorBox('EditError')` för att skapa en nod för meddelanden på formulärnivå. Formuläret skriver texten i noden vid misslyckande och rensar den när användaren skriver om eller försöker igen. Nätverksfel och misslyckade sparanden påverkar inte fältens ursprungliga giltighet.
