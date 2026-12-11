# Ujuva sildiga vedelklaasi sisestusväli

Puhtalt CSS-il põhinev ujuva sildiga sisestusväli: sisestamata olekus paikneb silt keskel ning toimib kohatäitjana, fookuse saamisel või sisu olemasolul skaleeritakse see sujuvalt üles ja paigutatakse tippsildiks. Eksportitakse lisaks kerge kinnitamisfunktsioon, mis võimaldab keele vahetamisel silti ja vihjeid kohapeal värskendada, ilma et sisestatud sisu ja fookus kaoks.

## Kasutusnäide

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

Ka staatilises HTML-lehes saab otse kirjutada järgmise struktuuri, et taaskasutada puhtalt CSS-il põhinevaid stiile:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span>Email</span>
</label>
```

## Liidesed ja parameetrid

- `Input(dom, val = '', type = 'text', cls = '')`: kinnitab elemendile `dom` sildi `<label class="Input">` ja tagastab `[ipt, set, unmount]`
- `ipt`: algne `<input>`-element, mille `.value` väärtust saab otse lugeda ja kirjutada ning `.disabled = true` abil keelata
- `set(label, hint?)`: uuendab kohapeal ujuva sildi teksti; `hint` edastamisel uuendatakse sünkroonselt ka fookusealust teisestast vihjest (kui seda ei edastata või väärtus on tühi, säilitatakse automaatselt `' '`, et käivitada CSS olekumuutust)
- `unmount()`: eemaldab sõlme ja puhastab ressursid

## Stiiliklassid ja olekute kirjeldus

- `.Input`: vaikimisi `52px` kõrgune vedelklaasi ujuva sildiga sisestusväli, mis toetab RTL-loogilist paigutust ja hõljuvat fookuskuma
- `.Input.Sm`: kompaktne `42px` kõrgune ja `10px` raadiusega variant, mis sobib tööriistaribadele ning vormiridade kombinatsioonidele
- `.Input.Mono`: sisestatud sisu muudetakse fikseeritud laiusega fondiks `--font-mono`, silt säilitab tavapärase sans-serif fondi
- `.Input.Err`: veakontrolli olek, kus raam, fookuskuma, kursor ja ujuv silt vahetuvad ühtlaselt hoiatavaks punaseks
- `input:disabled`: kuvab automaatselt keelatud oleku poolläbipaistva halli tausta ja keelatud kursori
