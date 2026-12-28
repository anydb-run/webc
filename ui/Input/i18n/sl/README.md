# Vnosno polje s plavajočo oznako in tekočim steklom

Vnosno polje s plavajočo oznako, zasnovano izključno v CSS – ko ni vnesenih znakov, je oznaka v središču in služi kot placeholder; ob poudarku ali že obstoječi vsebini se gladko poveča in premakne navzgor v zgornjo oznako; hkrati izvozi lahkonosno funkcijo za montažo, ki ob preklopu jezika osveži oznake in opozorila na mestu, ne da bi izgubila vneseno vsebino in fokus.

## Ključne točke povezave

Za priklop je potreben le vsebnik. Privzeto se ustvari prazno besedilno polje. `init(label, hint?)` naenkrat nastavi plavajočo oznako in namig ob osredotočenosti; vrednost vnosa, zahtevanost in stanje onemogočenosti se neposredno upravljajo prek izvornega polja za vnos. Pred odstranitvijo obrazca pokličite `unmount()`.

Za gesla lahko uporabite [InputPassword](https://webc.site/zh/ui/InputPassword), za potrditvene kode pa [InputCode](https://webc.site/zh/ui/InputCode). Tako polje za geslo kot polje za potrditveno kodo, povezano z obstoječim računom, vračata `[input, init, unmount]`.

## Primer uporabe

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

Statična HTML stran lahko neposredno zapiše naslednjo strukturo za ponovno uporabo slogov v čisti CSS:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span class="LgEllipsis">Email</span>
</label>
```

## Vmesnik in parametri

- `Input(dom, val = '', type = 'text', cls = '')`: v `dom` priključi `<label class="Input">` in vrne `[ipt, init, unmount]`
- `ipt`: izvirni `<input>` element, ki mu lahko neposredno berete in pišete `.value` ali nastavite `.disabled = true`
- `init(label, hint?)` na mestu posodobi besedilo, pri čemer ohrani vneseno vsebino in osredotočenost. Če je namig izpuščen, se stari namig izbriše, ohrani pa se presledek, potreben za preklop stanj CSS.
- `unmount()`: odnamesti vozlišče in počisti vire

## Opis slogovnih razredov in stanj

- `.Input`: privzeto `52px` visoko vhodno polje z učinkom tekočega stekla, podpira RTL logiko pozicioniranja in svetlobni obroč ob fokusiranju
- `.Input.Sm`: kompaktna različica z višino `42px` in zaobljenimi vogali `10px`, primerna za orodne vrstice in kombinirane vrstice obrazcev
- `.Input.Mono`: vsebino vhodnega polja preklopi v pisavo s fiksnim razmikom `--font-mono`, oznaka pa ostane v standardni pisavi brez nožičkov
- `.Input.Err`: stanje napake pri preverjanju; okvir, svetlobni obroč ob fokusiranju, kazalec in plavajoča oznaka se usklajeno preklapljajo v opozorilno rdečo barvo
- `input:disabled`: samodejno prikazuje prosojno sivo ozadje in onemogočen kazalec v onemogočenem stanju

## Kombinirana polja za vnos

- `.InputStack` navpično razporedi elemente obrazca, tako da namigi o napakah sledijo ustreznim poljem za vnos. Razmik lahko spremenite s `--input-gap`.
- `.InputRow` prikaže polje za vnos v isti vrstici z elementi, kot sta izbira telefonske številke in gumb za potrditveno kodo, pri čemer polje za vnos zavzame preostalo širino.
- Privzeto uvozite `inputAction` iz `Input/action.js` in ga uporabljajte skupaj z [Btn](https://webc.site/zh/ui/Btn). `inputAction(dom, icon, value?, type?, cls?)` vrne `{ input, init, row, button, unmount }`. Podajte razred ikone za gumb, nato pa gumbu nastavite dostopno ime in dejanje ob kliku. Stikalo za prikaz gesla in izbirnik datuma uporabljata isto strukturo.
- Ko kombinirani vrstici dodate `.InputGroup`, se namigi o napakah prikažejo pod celotno vrstico. Izbira telefonske številke, gumb za potrditveno kodo in stikalo za prikaz gesla ostanejo na svojem mestu.

## Namigi o napakah

Med vnosom se stari namigi skrijejo. Ko polje izgubi osredotočenost, se preveri oblika že vnesene vsebine; prazna zahtevana polja se označijo ob oddaji obrazca ali klicu `reportValidity()`. Če je več polj hkrati napačnih, se osredotočenost vrne na prvo napačno polje. Namigi so s polji za vnos povezani prek `aria-errormessage`, obstoječi `aria-describedby` pa se ohrani.

```js
const [name, label, drop] = Input(form),
  check = () => {
    const message = name.value.includes('@') ? 'Uporabniško ime ne sme vsebovati @' : ''
    inputValidity(name, message, false)
  },
  unmount = $un([$on(name, 'input', check), drop])

label('Uporabniško ime')
inputRequired(name)
```

- `inputRequired(input)` nastavi polje kot zahtevano. Če običajno besedilno polje nima prilagojene oblike, prepreči tudi vnos same presledkov. Pri geslih se uporabnikovi presledki ohranijo.
- `inputValidity(input, message, show?)` takoj posodobi izvorno preverjanje in vrne trenutno prikazani namig. Med vnosom prenesite `false`, da prikaz začasno odložite; v primerih, kot je napačno izbrana datoteka, kjer je potreben takojšen namig, prenesite `true`. Pri menjavi jezika izpustite tretji parameter, da ohranite trenutno stanje prikaza. Prazno niza izbrišeta prilagojeno napako, medtem ko izvorno preverjanje zahtevanosti in oblike ostanejo veljavna.
- `Input` samodejno poveže namige. Za samostojne izvorne elemente lahko po priklopu pokličete `const unbind = inputFeedback(input)`, na primer pri izbirniku datotek za profilno sliko. Pred odstranitvijo pokličite `unbind()`.
- Za rezultate, ki jih določa več polj, lahko z `errorBox('EditError')` ustvarite opozorilo na ravni obrazca. Obrazec vanj ob neuspehu vpiše besedilo, ob ponovnem vnosu ali poskusu pa ga izbriše. Omrežne težave in neuspeh shranjevanja ne vplivajo na izvorno veljavnost polj.
