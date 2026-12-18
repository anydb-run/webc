# Vloeiende-etiket-vloeibareglas-invoerveld

’n Vloeiende-etiket-invoerveld wat volledig met suiwer CSS gerealiseer word. Wanneer geen invoer daar is nie, word die etiket gesentreer as plekhouer-aanwyser; wanneer dit gefokus word of reeds inhoud bevat, word dit glad gekrimp en na bo geskuif as bo-etiket. Daarbenewens word ’n ligte monteringfunksie geëksporteer wat tydens taalwisseling die etiket en aanwysers ter plekke vernuwe sonder om invoerinhoud of fokus te verloor.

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

’n Statische HTML-bladsy kan die volgende struktuur ook direk skryf om die suiwer CSS-stylte te hergebruik:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span>Email</span>
</label>
```

## Koppelvlak en parameters

- `Input(dom, val = '', type = 'text', cls = '')`: Monter `<label class="Input">` op `dom` en gee `[ipt, set, unmount]` terug
- `ipt`: Die oorspronklike `<input>`-element; jy kan direk `.value` lees of skryf, of `.disabled = true` stel
- `set(label, hint?)`: Werk die vloeiende-etiket-tekst ter plekke by; indien `hint` oorgedra word, word die sekondêre fokus-aanwyser gelyktydig bygewerk (indien dit nie oorgedra word of leeg is, word `' '` outomaties behou om die CSS-toestandsomskakeling aan te dryf)
- `unmount()`: Verwyder die knoop en skoon op

## Stylklasse en toestandverduidelikings

- `.Input`: Die standaard-vloeibareglas-invoerveld met ’n hoogte van `52px`; ondersteun RTL-logiese posisionering en ’n fokusglansring by hover
- `.Input.Sm`: Kompakte hoogte van `42px` met `10px`-afgeronde hoeke, geskik vir werkbalk- en vormkombinasierye
- `.Input.Mono`: Die invoerinhoud skakel oor na ’n monospasiëlettertipe `--font-mono`, terwyl die etiket die gewone sonder-serif-lettertipe behou
- `.Input.Err`: Foutvalideringstoestand; die rand, fokusglansring, cursor en vloeiende etiket skakel almal na waarskuwingrooi
- `input:disabled`: Wys outomaties die gedeaktiveerde toestand met ’n deursigtige grys agtergrond en ’n gedeaktiveerde cursor
