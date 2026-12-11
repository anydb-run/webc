# Plaukiojančių žymų stiklinio skysčio įvesties laukas

Remiantis vien CSS sukurtas plaukiojančių žymų įvesties laukas: kai įvestis tuščia, žyma yra centre ir veikia kaip vietos užpildymo patarimas; gavus dėmesį arba atsiradus turiniui, ji sklandžiai sumažėja ir pakyla į viršų kaip viršutinė žyma. Taip pat eksportuojama lengva prijungimo funkcija, leidžianti keičiant kalbą vietoje atnaujinti žymą ir patarimą, neprarandant įvesto turinio ir fokusavimo.

## Naudojimo pavyzdys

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

Net statiniame HTML puslapyje galima tiesiog parašyti tokią struktūrą ir pakartotinai naudoti vien CSS stilius:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span>Email</span>
</label>
```

## Sąsaja ir parametrai

- `Input(dom, val = '', type = 'text', cls = '')`: prijungia `<label class="Input">` prie `dom` ir grąžina `[ipt, set, unmount]`
- `ipt`: natūralus `<input>` elementas; galima tiesiogiai skaityti ar rašyti `.value` arba nustatyti `.disabled = true`
- `set(label, hint?)`: vietoje atnaujina plaukiojančios žymos tekstą; pateikus `hint`, sinchroniškai atnaujina antrinį fokusavimo patarimą (jei nepateiktas arba tuščias, automatiškai išlaikomas `' '`, kad būtų suaktyvinamas CSS būsenos perjungimas)
- `unmount()`: atjungia mazgą ir atlieka valymą

## Stiliaus klasės ir būsenų aprašymas

- `.Input`: pagal nutylėjimą `52px` aukščio stiklinio skysčio plaukiojančio žymos įvesties laukas, palaikantis RTL logikinį pozicionavimą ir švytintį fokusavimo apvadą
- `.Input.Sm`: kompaktiškas, `42px` aukščio ir `10px` apvalūs kampai, tinkamas įrankių juostoms bei formos deriniams
- `.Input.Mono`: įvesties turinys perjungiamas į proporcingo pločio šriftą `--font-mono`, o žyma lieka įprastu be serifų šriftu
- `.Input.Err`: klaidos patikros būsena; apvadas, švytintis fokusavimo apvadas, žymeklis ir plaukiojanti žyma vieningai pakeičiami į perspėjimo raudoną spalvą
- `input:disabled`: automatiškai rodo išjungtą būseną – pusiau permatomą pilką foną ir išjungtą žymeklį
