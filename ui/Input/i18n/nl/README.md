# Invoerveld met zwevende labels en vloeibaar glas

Een op pure CSS gebaseerd invoerveld met zwevende labels. Zonder invoer staat het label gecentreerd als placeholder; bij focus of bestaande inhoud schaal het label soepel op en verschuift het naar boven. Daarnaast wordt een lichtgewicht mount-functie geëxporteerd die labels en hints ter plekke vernieuwt bij taalwissel, zonder verlies van invoerinhoud of focus.

## Belangrijke integratiepunten

Voor het mounten is alleen de container nodig. Standaard wordt een leeg tekstvak gegenereerd. `init(label, hint?)` stelt in één beweging zowel het zwevende label als de focus-hint in; de invoerwaarde, verplichte status en uitgeschakelde status worden rechtstreeks via het native invoerveld beheerd. Roep `unmount()` aan vóór het formulier wordt verwijderd.

Voor wachtwoorden kan [InputPassword](https://webc.site/zh/ui/InputPassword) worden gebruikt, voor verificatiecodes [InputCode](https://webc.site/zh/ui/InputCode). Zowel het wachtwoordveld als het verificatiecodeveld dat aan een bestaand account is gekoppeld geven `[input, init, unmount]` terug.

## Gebruiksvoorbeeld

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

Een statische HTML-pagina kan de onderstaande structuur direct schrijven om de pure CSS-stijlen te hergebruiken:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span class="LgEllipsis">Email</span>
</label>
```

## Interface en parameters

- `Input(dom, val = '', type = 'text', cls = '')`: monteert `<label class="Input">` in `dom` en geeft `[ipt, init, unmount]` terug
- `ipt`: het native `<input>`-element; `.value` is direct lees- en schrijfbaar, en `.disabled = true` kan worden ingesteld
- `init(label, hint?)` werkt de tekst ter plekke bij en behoudt de invoerinhoud en focus. Als de hint wordt weggelaten, wordt de oude hint gewist, maar de witruimte die CSS-statuswisselingen vereisen blijft behouden.
- `unmount()`: demonteert de node en ruimt op

## Stijlklassen en statusbeschrijving

- `.Input`: standaard vloeibaar-glas invoerveld met zwevend label en `52px` hoogte; ondersteunt RTL-logische positionering en een focusglans bij hover
- `.Input.Sm`: compacte variant met `42px` hoogte en `10px` afgeronde hoeken, geschikt voor werkbalken en gecombineerde formulierregels
- `.Input.Mono`: invoerinhoud schakelt over naar monospace-lettertype `--font-mono`; het label behoudt het standaard schreefloze lettertype
- `.Input.Err`: foutvalideringstatus; rand, focusglans, cursor en zwevend label schakelen unaniem over naar waarschuwing-rood
- `input:disabled`: presenteert automatisch een semi-transparante grijze achtergrond en een uitgeschakelde cursor in de disabled-status

## Gecombineerde invoervelden

- `.InputStack` rangschikt formulierbesturingselementen verticaal, zodat foutmeldingen direct onder het bijbehorende invoerveld verschijnen. De tussenruimte kan via `--input-gap` worden aangepast.
- `.InputRow` plaatst het invoerveld naast besturingselementen zoals de landcode-selector en de verificatiecodeknop; het invoerveld neemt de resterende breedte in.
- Importeer standaard `inputAction` uit `Input/action.js` en gebruik deze samen met [Btn](https://webc.site/zh/ui/Btn). `inputAction(dom, icon, value?, type?, cls?)` geeft `{ input, init, row, button, unmount }` terug. Geef de icoonklassenaam van de knop door en stel vervolgens de toegankelijkheidsnaam en het klikgedrag van de knop in. De schakelaar voor het weergeven van wachtwoorden en de datumselector delen deze structuur.
- Wanneer een gecombineerde rij wordt voorzien van `.InputGroup`, verschijnt de foutmelding onder de hele rij. De landcode, verificatiecodeknop en de schakelaar voor het weergeven van wachtwoorden blijven op hun oorspronkelijke positie.

## Foutmeldingen

Verberg oude meldingen tijdens het invoeren. Reeds ingevulde inhoud wordt bij het verliezen van de focus op formaat gecontroleerd; lege verplichte velden worden gemeld bij het verzenden of bij het aanroepen van `reportValidity()`. Als meerdere velden tegelijk fouten vertonen, wordt de focus teruggezet naar het eerste foutieve veld. De melding wordt via `aria-errormessage` aan het invoerveld gekoppeld, waarbij de bestaande `aria-describedby` behouden blijft.

```js
const [name, label, drop] = Input(form),
  check = () => {
    const message = name.value.includes('@') ? 'Gebruikersnaam mag geen @ bevatten' : ''
    inputValidity(name, message, false)
  },
  unmount = $un([$on(name, 'input', check), drop])

label('Gebruikersnaam')
inputRequired(name)
```

- `inputRequired(input)` stelt het veld verplicht. Bij gewone tekstvakken zonder aangepast formaat wordt ook volledig witte inhoud geblokkeerd. Bij wachtwoorden behouden door de gebruiker ingevoerde spaties.
- `inputValidity(input, message, show?)` werkt de native validatie onmiddellijk bij en geeft de momenteel weergegeven melding terug. Geef tijdens het invoeren `false` door om de weergave uit te stellen; geef in situaties die onmiddellijke melding vereisen (zoals een verkeerd bestand selecteren) `true` door. Sla bij het wisselen van taal de derde parameter over om de weergavestatus te behouden. Een lege string wist de aangepaste foutmelding, maar de native verplichte- en formaatcontroles blijven van kracht.
- `Input` koppelde meldingen automatisch. Voor losse native besturingselementen kunt u na het mounten `const unbind = inputFeedback(input)` aanroepen, bijvoorbeeld voor een profielfoto-bestandsselector. Roep `unbind()` aan vóór verwijdering.
- Resultaten die door meerdere velden gezamenlijk worden bepaald, kunnen worden weergegeven met `errorBox('EditError')`, waarmee een melding op formulierniveau wordt aangemaakt. Het formulier schrijft hierin de tekst bij een fout en wist deze bij opnieuw invoeren of opnieuw proberen. Netwerkproblemen en opslagfouten hebben geen invloed op de native validatiestatus van de velden.
