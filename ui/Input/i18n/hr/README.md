# Polje za unos s plutajućom oznakom u tekućem staklu

Polje za unos s plutajućom oznakom izrađeno isključivo u CSS-u: kada nije unesen sadržaj, oznaka je centrirana i služi kao privremeni upitnik, a pri usredotočivanju ili postojanju sadržaja glatko se skalira i pomiče prema vrhu kao gornja oznaka; istodobno se izvozi lagana funkcija za pričvršćivanje koja pri promjeni jezika ažurira oznaku i upitnik na mjestu, bez gubitka unesenog sadržaja i fokusa.

## Primjer upotrebe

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

U statičnoj HTML stranici možete izravno upisati sljedeću strukturu kako biste ponovno iskoristili isključivo CSS stilove:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span>Email</span>
</label>
```

## Sučelje i parametri

- `Input(dom, val = '', type = 'text', cls = '')`: pričvršćuje `<label class="Input">` na `dom` i vraća `[ipt, set, unmount]`
- `ipt`: izvorni element `<input>`; izravno možete čitati i zapisivati `.value` ili postaviti `.disabled = true`
- `set(label, hint?)`: ažurira tekst plutajuće oznake na mjestu; pri proslijeđenom `hint`-u istodobno se ažurira sekundarni upitnik pri usredotočivanju (ako se ne proslijedi ili je prazna vrijednost, automatski se održava `' '` kako bi se pokrenula promjena CSS stanja)
- `unmount()`: odvaja čvor i čisti resurse

## Opis stilskih klasa i stanja

- `.Input`: zadano polje za unos u tekućem staklu visine `52px` s plutajućom oznakom, podržava RTL logičko pozicioniranje i svjetleći prsten pri usredotočivanju
- `.Input.Sm`: kompaktna verzija s visinom `42px` i zaobljenim kutovima od `10px`, prikladna za alatne trake i kombinirane retke obrazaca
- `.Input.Mono`: sadržaj unosa prebacuje se na monospacijski font `--font-mono`, dok oznaka ostaje u standardnom sans-serifnom fontu
- `.Input.Err`: stanje provjere pogreške; okvir, svjetleći prsten pri usredotočivanju, kursor i plutajuća oznaka prebacuju se na upozoravajuću crvenu boju
- `input:disabled`: automatski prikazuje poluprozirnu sivu pozadinu i onemogućeni kursor
