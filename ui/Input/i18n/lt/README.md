# Plaukiojančių žymų stiklinio skysčio įvesties laukas

Remiantis vien CSS sukurtas plaukiojančių žymų įvesties laukas: kai įvestis tuščia, žyma yra centre ir veikia kaip vietos užpildymo patarimas; gavus dėmesį arba atsiradus turiniui, ji sklandžiai sumažėja ir pakyla į viršų kaip viršutinė žyma. Taip pat eksportuojama lengva prijungimo funkcija, leidžianti keičiant kalbą vietoje atnaujinti žymą ir patarimą, neprarandant įvesto turinio ir fokusavimo.

## Prieigos pagrindai

Prisegimui reikia tik konteinerio. Numatyta – tuščias teksto laukas. `init(label, hint?)` vienu veiksmu nustato kilnojamą žymą ir fokusavimo paaiškinimą; įvesties vertę, privalomumą ir neaktyvumą valdo natyvinis įvesties laukas. Prieš pašalindami formą, iškvieskite `unmount()`.

Slaptažodžiui galima naudoti [InputPassword](https://webc.site/zh/ui/InputPassword), patvirtinimo kodui – [InputCode](https://webc.site/zh/ui/InputCode). Tiek slaptažodžio laukas, tiek su esama paskyra susietas patvirtinimo kodo laukas grąžina `[input, init, unmount]`.

## Naudojimo pavyzdys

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

Net statiniame HTML puslapyje galima tiesiog parašyti tokią struktūrą ir pakartotinai naudoti vien CSS stilius:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span class="LgEllipsis">Email</span>
</label>
```

## Sąsaja ir parametrai

- `Input(dom, val = '', type = 'text', cls = '')`: prisega `<label class="Input">` prie `dom` ir grąžina `[ipt, init, unmount]`
- `ipt`: natūralus `<input>` elementas; galima tiesiogiai skaityti ar rašyti `.value` arba nustatyti `.disabled = true`
- `init(label, hint?)` vietoje atnaujina tekstą, išsaugodamas įvestį ir fokusą. Praleidus paaiškinimą, pašalinamas senasis, tačiau išsaugomos spragos, reikalingos CSS būsenų perjungimui.
- `unmount()`: atjungia mazgą ir atlieka valymą

## Stiliaus klasės ir būsenų aprašymas

- `.Input`: pagal nutylėjimą `52px` aukščio stiklinio skysčio plaukiojančio žymos įvesties laukas, palaikantis RTL logikinį pozicionavimą ir švytintį fokusavimo apvadą
- `.Input.Sm`: kompaktiškas, `42px` aukščio ir `10px` apvalūs kampai, tinkamas įrankių juostoms bei formos deriniams
- `.Input.Mono`: įvesties turinys perjungiamas į proporcingo pločio šriftą `--font-mono`, o žyma lieka įprastu be serifų šriftu
- `.Input.Err`: klaidos patikros būsena; apvadas, švytintis fokusavimo apvadas, žymeklis ir plaukiojanti žyma vieningai pakeičiami į perspėjimo raudoną spalvą
- `input:disabled`: automatiškai rodo išjungtą būseną – pusiau permatomą pilką foną ir išjungtą žymeklį

## Deriniai įvesties laukai

- `.InputStack` vertikaliai išrikiuoja formos valdiklius, kad klaidų pranešimai rodytųsi iškart po atitinkamo įvesties lauko. Atstumą galima keisti per `--input-gap`.
- `.InputRow` išrikiuoja įvesties lauką greta šalies kodo parinkiklio, patvirtinimo kodo mygtuko ir kitų valdiklių; įvesties laukas užima likusią plotį.
- Iš `Input/action.js` numatytai importuojamas `inputAction`, skirtas naudoti kartu su [Btn](https://webc.site/zh/ui/Btn). `inputAction(dom, icon, value?, type?, cls?)` grąžina `{ input, init, row, button, unmount }`. Įduokite mygtuko piktogramos klasės pavadinimą, tada nustatykite mygtuko prieinamumo pavadinimą ir spustelėjimo veiksmą. Slaptažodžio matomumo jungiklis ir datos parinkiklis naudoja tą pačią struktūrą.
- Pridėjus `.InputGroup` prie derinio eilutės, klaidų pranešimai rodomi po visa eilutę. Šalies kodas, patvirtinimo kodo mygtukas ir slaptažodžio matomumo jungiklis lieka savo vietose.

## Klaidų pranešimai

Įvedant slėpiami seni pranešimai. Užpildytų laukų formatas tikrinamas prarandant fokusą, tuščius privalomus laukus – pateikiant formą arba iškviečiant `reportValidity()`. Keliems vienu metu klaidingiems laukams fokusas grąžinamas į pirmąjį klaidingą. Pranešimas susiejamas su įvesties lauku per `aria-errormessage`, išsaugant esamą `aria-describedby`.

```js
const [name, label, drop] = Input(form),
  check = () => {
    const message = name.value.includes('@') ? 'Vartotojo vardo negali būti simbolis @' : ''
    inputValidity(name, message, false)
  },
  unmount = $un([$on(name, 'input', check), drop])

label('Vartotojo vardas')
inputRequired(name)
```

- `inputRequired(input)` žymi lauką privalomu. Paprastam teksto laukui be pasirinktinio formato taip pat atmetamas vien tuščias turinys. Slaptažodyje išsaugomos naudotojo įvestos tarpinės.
- `inputValidity(input, message, show?)` iškart atnaujina natyvinius patikrinimus ir grąžina dabar rodomą pranešimą. Įvedant perduokite `false`, kad atidėtumėte rodymą; situacijose, kai reikia iškart informuoti (pvz., pasirinkus netinkamą failą), – `true`. Keičiant kalbą praleiskite trečiąjį parametrą, kad išsaugotumėte rodymo būseną. Tuščia eilutė pašalina pasirinktinę klaidą, tačiau natyvinių privalomumo ir formato patikrinimų ji nepakeičia.
- `Input` automatiškai susieja pranešimus. Atskirus natyvinius valdiklius po prisegimo galima susieti iškviečiant `const unbind = inputFeedback(input)`, pvz., profilio nuotraukos failo parinkiklį. Prieš pašalinant iškvieskite `unbind()`.
- Rezultatą, kurį lemia keli laukai, galima rodyti sukuriant formos lygmens pranešimo mazgą per `errorBox('EditError')`; forma klaidos atveju įrašo tekstą, o pakartotinai įvedant arba bandant iš naujo – išvalo. Tinklo klaidos ir nepavykęs išsaugojimas nekeičia laukų natyvinės patikros.
