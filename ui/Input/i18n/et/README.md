# Ujuva sildiga vedelklaasi sisestusväli

Puhtalt CSS-il põhinev ujuva sildiga sisestusväli: sisestamata olekus paikneb silt keskel ning toimib kohatäitjana, fookuse saamisel või sisu olemasolul skaleeritakse see sujuvalt üles ja paigutatakse tippsildiks. Eksportitakse lisaks kerge kinnitamisfunktsioon, mis võimaldab keele vahetamisel silti ja vihjeid kohapeal värskendada, ilma et sisestatud sisu ja fookus kaoks.

## Ühenduspunktid

Kinnitamiseks on vaja ainult konteinerit. Vaikevalmisolekus luuakse tühi tekstiväli. `init(label, hint?)` seadistab korraga nii hõljuva sildi kui ka fookuse vihje; sisestusväärtust, kohustuslikkust ja keelatud olekut juhitakse otse loomuliku sisestusvälja kaudu. Enne vormi eemaldamist kutsuge välja `unmount()`.

Parooli jaoks saab kasutada [InputPassword](https://webc.site/zh/ui/InputPassword) ja kontrollkoodi jaoks [InputCode](https://webc.site/zh/ui/InputCode). Nii parooliväli kui ka olemasoleva kontoga seotud kontrollkoodiväli tagastavad `[input, init, unmount]`.

## Kasutusnäide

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

Ka staatilises HTML-lehes saab otse kirjutada järgmise struktuuri, et taaskasutada puhtalt CSS-il põhinevaid stiile:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span class="LgEllipsis">Email</span>
</label>
```

## Liidesed ja parameetrid

- `Input(dom, val = '', type = 'text', cls = '')`: kinnitab elemendile `dom` komponenti `<label class="Input">` ja tagastab `[ipt, init, unmount]`
- `ipt`: algne `<input>`-element, mille `.value` väärtust saab otse lugeda ja kirjutada ning `.disabled = true` abil keelata
- `init(label, hint?)` uuendab teksti kohapeal, säilitades sisestatud väärtuse ja fookuse. Kui vihje jäetakse välja, eemaldatakse vana vihje, kuid jäetakse alles CSS-i olekuvahetuseks vajalik tühimik.
- `unmount()`: eemaldab sõlme ja puhastab ressursid

## Stiiliklassid ja olekute kirjeldus

- `.Input`: vaikimisi `52px` kõrgune vedelklaasi ujuva sildiga sisestusväli, mis toetab RTL-loogilist paigutust ja hõljuvat fookuskuma
- `.Input.Sm`: kompaktne `42px` kõrgune ja `10px` raadiusega variant, mis sobib tööriistaribadele ning vormiridade kombinatsioonidele
- `.Input.Mono`: sisestatud sisu muudetakse fikseeritud laiusega fondiks `--font-mono`, silt säilitab tavapärase sans-serif fondi
- `.Input.Err`: veakontrolli olek, kus raam, fookuskuma, kursor ja ujuv silt vahetuvad ühtlaselt hoiatavaks punaseks
- `input:disabled`: kuvab automaatselt keelatud oleku poolläbipaistva halli tausta ja keelatud kursori

## Kombineeritud sisestusväljad

- `.InputStack` paigutab vormielemendid vertikaalselt, nii et veateated ilmuvad kohe vastava sisestusvälja järel. Vahekaugust saab muuta parameetriga `--input-gap`.
- `.InputRow` paigutab sisestusvälja ritta riigikoodi valija, kontrollkoodi nupu ja muude elementidega; sisestusväli hõivab ülejäänud laiuse.
- Failist `Input/action.js` imporditakse vaikevalmisolekul `inputAction`, mida kasutatakse koos komponendiga [Btn](https://webc.site/zh/ui/Btn). `inputAction(dom, icon, value?, type?, cls?)` tagastab `{ input, init, row, button, unmount }`. Edastage nupule ikooni klassinimi ning määrake seejärel nupule juurdepääsetavusnimi ja klikktoiming. Seda struktuuri kasutavad nii parooli näitamise lüliti kui ka kuupäeva valija.
- Kui kombineeritud reale lisada `.InputGroup`, paigutatakse veateade kogu rea alla. Riigikood, kontrollkoodi nupp ja parooli näitamise lüliti jäävad oma kohale.

## Veateated

Sisestamise ajal varjatakse vana teadet. Juba sisestatud väärtuse vormingut kontrollitakse fookuse kaotamisel; tühja kohustusliku välja puhul kuvatakse teade vormi saatmisel või `reportValidity()` väljakutsumisel. Kui mitu välja on korraga vigased, viiakse fookus tagasi esimese vigase välja juurde. Teade seostatakse sisestusväljaga `aria-errormessage` abil, säilitades samal ajal olemasoleva `aria-describedby`.

```js
const [name, label, drop] = Input(form),
  check = () => {
    const message = name.value.includes('@') ? 'Kasutajanimi ei tohi sisaldada märki @' : ''
    inputValidity(name, message, false)
  },
  unmount = $un([$on(name, 'input', check), drop])

label('Kasutajanimi')
inputRequired(name)
```

- `inputRequired(input)` määrab välja kohustuslikuks. Tavalise tekstivälja puhul, millel puudub kohandatud vorming, blokeeritakse ka puhtalt tühja sisendi vastuvõtmine. Parooli puhul säilitatakse kasutaja sisestatud tühikud.
- `inputValidity(input, message, show?)` uuendab kohe loomuliku kehtivuse kontrolli ja tagastab praegu kuvatava teate. Sisestamise ajal edastage `false`, et kuvamist edasi lükata; olukordades, kus on vaja kohest teadet, näiteks vale faili valimisel, edastage `true`. Keele vahetamisel jätke kolmas parameeter välja, et säilitada kuvatav olek. Tühi sümbolirida eemaldab kohandatud vea, kuid loomulikud kohustuslikkuse ja vormingu kontrollid jäävad kehtima.
- `Input` seostab teate automaatselt väljaga. Iseseisva loomuliku elemendi puhul saab pärast kinnitamist kutsuda välja `const unbind = inputFeedback(input)`, näiteks profiilipildi failivalija korral. Enne eemaldamist kutsuge välja `unbind()`.
- Mitme välja ühise tulemuse jaoks saab `errorBox('EditError')` abil luua vormitasandi teatemenoodi. Vorm kirjutab sellele vea korral teksti ning see kustutatakse uue sisestuse või uue katse korral. Võrgu tõrked ja salvestamise ebaõnnestumised ei muuda väljade loomulikku kehtivust.
