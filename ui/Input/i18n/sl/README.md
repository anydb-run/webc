# Vnosno polje s plavajočo oznako in tekočim steklom

Vnosno polje s plavajočo oznako, zasnovano izključno v CSS – ko ni vnesenih znakov, je oznaka v središču in služi kot placeholder; ob poudarku ali že obstoječi vsebini se gladko poveča in premakne navzgor v zgornjo oznako; hkrati izvozi lahkonosno funkcijo za montažo, ki ob preklopu jezika osveži oznake in opozorila na mestu, ne da bi izgubila vneseno vsebino in fokus.

## Primer uporabe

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

Statična HTML stran lahko neposredno zapiše naslednjo strukturo za ponovno uporabo slogov v čisti CSS:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span>Email</span>
</label>
```

## Vmesnik in parametri

- `Input(dom, val = '', type = 'text', cls = '')`: namesti `<label class="Input">` v `dom` in vrne `[ipt, set, unmount]`
- `ipt`: izvirni `<input>` element, ki mu lahko neposredno berete in pišete `.value` ali nastavite `.disabled = true`
- `set(label, hint?)`: posodobi besedilo plavajoče oznake v mestu; ob posredovanju `hint` hkrati posodobi tudi sekundarno namigo ob fokusiranju (če ni posredovana ali je prazna, samodejno ohrani `' '`, da sproži preklapljanje stanja v CSS-ju)
- `unmount()`: odnamesti vozlišče in počisti vire

## Opis slogovnih razredov in stanj

- `.Input`: privzeto `52px` visoko vhodno polje z učinkom tekočega stekla, podpira RTL logiko pozicioniranja in svetlobni obroč ob fokusiranju
- `.Input.Sm`: kompaktna različica z višino `42px` in zaobljenimi vogali `10px`, primerna za orodne vrstice in kombinirane vrstice obrazcev
- `.Input.Mono`: vsebino vhodnega polja preklopi v pisavo s fiksnim razmikom `--font-mono`, oznaka pa ostane v standardni pisavi brez nožičkov
- `.Input.Err`: stanje napake pri preverjanju; okvir, svetlobni obroč ob fokusiranju, kazalec in plavajoča oznaka se usklajeno preklapljajo v opozorilno rdečo barvo
- `input:disabled`: samodejno prikazuje prosojno sivo ozadje in onemogočen kazalec v onemogočenem stanju
