# Vloeiende-etiket-vloeibareglas-invoerveld

’n Vloeiende-etiket-invoerveld wat volledig met suiwer CSS gerealiseer word. Wanneer geen invoer daar is nie, word die etiket gesentreer as plekhouer-aanwyser; wanneer dit gefokus word of reeds inhoud bevat, word dit glad gekrimp en na bo geskuif as bo-etiket. Daarbenewens word ’n ligte monteringfunksie geëksporteer wat tydens taalwisseling die etiket en aanwysers ter plekke vernuwe sonder om invoerinhoud of fokus te verloor.

## Toegangspunte

Vir montering is slegs die houer nodig. Standaard word 'n leë tekskassie gegenereer. `init(label, hint?)` stel die zwevende etiket en fokuswenk eenmalig in; die invoerwaarde, verpligte status en gedeaktiveerde status word direk deur die oorspronklike invoerveld beheer. Roep `unmount()` aan voordat die vorm verwyder word.

Vir wagwoorde kan [InputPassword](https://webc.site/zh/ui/InputPassword) gebruik word, en vir verifikasiekodes kan [InputCode](https://webc.site/zh/ui/InputCode) gebruik word. Sowel die wagwoordveld as die verifikasieveld wat aan 'n bestaande rekening gekoppel is, gee `[input, init, unmount]` terug.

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

’n Statische HTML-bladsy kan die volgende struktuur ook direk skryf om die suiwer CSS-stylte te hergebruik:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span class="LgEllipsis">Email</span>
</label>
```

## Koppelvlak en parameters

- `Input(dom, val = '', type = 'text', cls = '')`: Monteer `<label class="Input">` in `dom` en gee `[ipt, init, unmount]` terug.
- `ipt`: Die oorspronklike `<input>`-element; jy kan direk `.value` lees of skryf, of `.disabled = true` stel
- `init(label, hint?)` werk die teks ter plekke by en behou die invoerinhoud en fokus. As die wenk weggelaat word, word die ou wenk gewis, maar die spasie wat vir CSS-statuswisseling nodig is, word behoue.
- `unmount()`: Verwyder die knoop en skoon op

## Stylklasse en toestandverduidelikings

- `.Input`: Die standaard-vloeibareglas-invoerveld met ’n hoogte van `52px`; ondersteun RTL-logiese posisionering en ’n fokusglansring by hover
- `.Input.Sm`: Kompakte hoogte van `42px` met `10px`-afgeronde hoeke, geskik vir werkbalk- en vormkombinasierye
- `.Input.Mono`: Die invoerinhoud skakel oor na ’n monospasiëlettertipe `--font-mono`, terwyl die etiket die gewone sonder-serif-lettertipe behou
- `.Input.Err`: Foutvalideringstoestand; die rand, fokusglansring, cursor en vloeiende etiket skakel almal na waarskuwingrooi
- `input:disabled`: Wys outomaties die gedeaktiveerde toestand met ’n deursigtige grys agtergrond en ’n gedeaktiveerde cursor

## Saamgestelde invoervelde

- `.InputStack` rangskik vormbeheerders vertikaal, sodat foutwenke direk na die ooreenstemmende invoerveld volg. Die afstand kan met `--input-gap` aangepas word.
- `.InputRow` plaas die invoerveld langs beheerders soos landkodekiezers en verifikasieknoppies, terwyl die invoerveld die oorblywende breedte inneem.
- Voer `inputAction` standaard in vanaf `Input/action.js` en gebruik dit saam met [Btn](https://webc.site/zh/ui/Btn). `inputAction(dom, icon, value?, type?, cls?)` gee `{ input, init, row, button, unmount }` terug. Oordra die ikoon-klasnaam vir die knoppie en stel daarna die toeganklikheidsnaam en klikgedrag in. Die skakelaar vir die vertoning van wagwoorde en die datumkiezer gebruik albei hierdie struktuur.
- Wanneer `.InputGroup` by die saamgestelde ry gevoeg word, verskyn die foutwenk onder die hele ry. Die landkode, verifikasieknoppie en wagwoordvertoningsskakelaar bly op hul oorspronklike plekke.

## Foutwenke

Verberg die ou wenk tydens invoer. Reeds ingevoerde inhoud word seergekeer wat die fokus verloor; leë verpligte velde word gewaarsku wanneer die vorm ingedien word of `reportValidity()` aangeroep word. Wanneer verskeie velde gelyktydig fouteer, keer die fokus terug na die eerste foutiewe veld. Die wenk word met `aria-errormessage` aan die invoerveld gekoppel, terwyl enige bestaande `aria-describedby` behoue bly.

```js
const [name, label, drop] = Input(form),
  check = () => {
    const message = name.value.includes('@') ? 'Gebruikersnaam mag nie @ bevat nie' : ''
    inputValidity(name, message, false)
  },
  unmount = $un([$on(name, 'input', check), drop])

label('Gebruikersnaam')
inputRequired(name)
```

- `inputRequired(input)` stel die veld as verplig. Vir gewone teksvelde sonder pasgemaakte formaatseëring word suiwer leë inhoud ook onderskep. Spasies wat gebruikers in wagwoorde invoer, word behoue.
- `inputValidity(input, message, show?)` werk die oorspronklike geldigheidskontrole onmiddellik by en gee die tans vertoonde wenk terug. Oordra `false` tydens invoer om die vertoning uit te stel; oordra `true` in situasies waar onmiddellike waarskuwing nodig is, soos wanneer 'n verkeerde lêer gekies is. Wanneer taal gewissel word, laat die derde parameter weg om die vertoonstatus te behoue. 'n Leë string wys pasgemaakte foute uit, maar die oorspronklike verpligte- en formaatseëring bly van krag.
- `Input` koppel wenke outomaties. Vir onafhanklike oorspronklike beheerders kan `const unbind = inputFeedback(input)` ná montering aangeroep word, byvoorbeeld vir 'n profielfoto-lêerkiezer. Roep `unbind()` aan voordat dit verwyder word.
- Resultate wat deur verskeie velde saam bepaal word, kan met `errorBox('EditError')` 'n vormvlak-wenknode skep. Die vorm skryf die teks wanneer dit misluk, en wis dit wanneer nuwe invoer gedoen of die poging herhaal word. Netwerkprobleme en mislukte stoorings verander nie die oorspronklike geldigheid van die velde nie.
