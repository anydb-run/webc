# Invoerveld met zwevende labels en vloeibaar glas

Een op pure CSS gebaseerd invoerveld met zwevende labels. Zonder invoer staat het label gecentreerd als placeholder; bij focus of bestaande inhoud schaal het label soepel op en verschuift het naar boven. Daarnaast wordt een lichtgewicht mount-functie geëxporteerd die labels en hints ter plekke vernieuwt bij taalwissel, zonder verlies van invoerinhoud of focus.

## Gebruiksvoorbeeld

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

Een statische HTML-pagina kan de onderstaande structuur direct schrijven om de pure CSS-stijlen te hergebruiken:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span>Email</span>
</label>
```

## Interface en parameters

- `Input(dom, val = '', type = 'text', cls = '')`: monteert `<label class="Input">` op `dom` en retourneert `[ipt, set, unmount]`
- `ipt`: het native `<input>`-element; `.value` is direct lees- en schrijfbaar, en `.disabled = true` kan worden ingesteld
- `set(label, hint?)`: werkt het zwevende label ter plekke bij; bij aanlevering van `hint` wordt de secundaire focus-hint gesynchroniseerd (ontbreekt `hint` of is deze leeg, dan wordt automatisch `' '` behouden om de CSS-statuswissel te drijven)
- `unmount()`: demonteert de node en ruimt op

## Stijlklassen en statusbeschrijving

- `.Input`: standaard vloeibaar-glas invoerveld met zwevend label en `52px` hoogte; ondersteunt RTL-logische positionering en een focusglans bij hover
- `.Input.Sm`: compacte variant met `42px` hoogte en `10px` afgeronde hoeken, geschikt voor werkbalken en gecombineerde formulierregels
- `.Input.Mono`: invoerinhoud schakelt over naar monospace-lettertype `--font-mono`; het label behoudt het standaard schreefloze lettertype
- `.Input.Err`: foutvalideringstatus; rand, focusglans, cursor en zwevend label schakelen unaniem over naar waarschuwing-rood
- `input:disabled`: presenteert automatisch een semi-transparante grijze achtergrond en een uitgeschakelde cursor in de disabled-status
