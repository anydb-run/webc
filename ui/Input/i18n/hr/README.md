# Polje za unos s plutajućom oznakom u tekućem staklu

Polje za unos s plutajućom oznakom izrađeno isključivo u CSS-u: kada nije unesen sadržaj, oznaka je centrirana i služi kao privremeni upitnik, a pri usredotočivanju ili postojanju sadržaja glatko se skalira i pomiče prema vrhu kao gornja oznaka; istodobno se izvozi lagana funkcija za pričvršćivanje koja pri promjeni jezika ažurira oznaku i upitnik na mjestu, bez gubitka unesenog sadržaja i fokusa.

## Ključne točke integracije

Za montiranje potreban je samo kontejner. Zadano se generira prazno tekstualno polje. `init(label, hint?)` istodobno postavlja plutajuću oznaku i savjet pri fokusu; vrijednost unosa, obveznost i stanje onemogućavanja izravno se upravljaju putem izvornog polja za unos. Prije uklanjanja obrasca pozovite `unmount()`.

Za lozinke može se upotrijebiti [InputPassword](https://webc.site/zh/ui/InputPassword), a za kodove provjere [InputCode](https://webc.site/zh/ui/InputCode). I polje za lozinku i polje za kod provjere povezano s postojećim računom vraćaju `[input, init, unmount]`.

## Primjer upotrebe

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

U statičnoj HTML stranici možete izravno upisati sljedeću strukturu kako biste ponovno iskoristili isključivo CSS stilove:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span class="LgEllipsis">Email</span>
</label>
```

## Sučelje i parametri

- `Input(dom, val = '', type = 'text', cls = '')`: montira `<label class="Input">` u `dom` i vraća `[ipt, init, unmount]`
- `ipt`: izvorni element `<input>`; izravno možete čitati i zapisivati `.value` ili postaviti `.disabled = true`
- `init(label, hint?)` ažurira tekst na mjestu, zadržavajući sadržaj unosa i fokus. Ako se savjet izostavi, briše se stari savjet, ali zadržava se praznina potrebna za CSS promjene stanja.
- `unmount()`: odvaja čvor i čisti resurse

## Opis stilskih klasa i stanja

- `.Input`: zadano polje za unos u tekućem staklu visine `52px` s plutajućom oznakom, podržava RTL logičko pozicioniranje i svjetleći prsten pri usredotočivanju
- `.Input.Sm`: kompaktna verzija s visinom `42px` i zaobljenim kutovima od `10px`, prikladna za alatne trake i kombinirane retke obrazaca
- `.Input.Mono`: sadržaj unosa prebacuje se na monospacijski font `--font-mono`, dok oznaka ostaje u standardnom sans-serifnom fontu
- `.Input.Err`: stanje provjere pogreške; okvir, svjetleći prsten pri usredotočivanju, kursor i plutajuća oznaka prebacuju se na upozoravajuću crvenu boju
- `input:disabled`: automatski prikazuje poluprozirnu sivu pozadinu i onemogućeni kursor

## Kombinirana polja za unos

- `.InputStack` vertikalno raspoređuje kontrole obrasca kako bi se poruke o pogreškama nalazile neposredno ispod odgovarajućih polja za unos. Razmak se može promijeniti putem `--input-gap`.
- `.InputRow` postavlja polje za unos vodoravno uz kontrole poput odabira pozivnog broja i gumba za kod provjere, pri čemu polje za unos zauzima preostalu širinu.
- Iz `Input/action.js` zadano se uvozi `inputAction` za uporabu uz [Btn](https://webc.site/zh/ui/Btn). `inputAction(dom, icon, value?, type?, cls?)` vraća `{ input, init, row, button, unmount }`. Proslijedite naziv klase ikone gumba, a zatim gumbu postavite pristupačno ime i ponašanje pri kliku. Prekidač za prikaz lozinke i odabirnik datuma dijele istu strukturu.
- Nakon dodavanja `.InputGroup` kombiniranom retku, poruka o pogrešci prikazuje se ispod cijelog retka. Pozivni broj, gumb za kod provjere i prekidač za prikaz lozinke ostaju na svojim mjestima.

## Poruke o pogreškama

Stara se poruka skriva tijekom unosa. Već ispunjeni sadržaj provjerava se po formatu kada izgubi fokus, a prazna obvezna polja označavaju se pri slanju ili pozivu `reportValidity()`. Kada se pojavi više pogrešaka istodobno, fokus se vraća na prvo pogrešno polje. Poruka se povezuje s poljem za unos putem `aria-errormessage`, pri čemu se zadržava postojeći `aria-describedby`.

```js
const [name, label, drop] = Input(form),
  check = () => {
    const message = name.value.includes('@') ? 'Korisničko ime ne smije sadržavati @' : ''
    inputValidity(name, message, false)
  },
  unmount = $un([$on(name, 'input', check), drop])

label('Korisničko ime')
inputRequired(name)
```

- `inputRequired(input)` postavlja obveznost unosa. Kod običnih tekstualnih polja bez prilagođenog formata također se blokira unos koji se sastoji isključivo od praznina. Kod lozinki zadržavaju se praznine koje je korisnik unio.
- `inputValidity(input, message, show?)` odmah ažurira izvornu provjeru i vraća trenutačno prikazanu poruku. Tijekom unosa proslijedite `false` kako biste odgodili prikaz, a u situacijama koje zahtijevaju trenutačno upozorenje, poput odabira pogrešne datoteke, proslijedite `true`. Pri promjeni jezika izostavite treći parametar kako biste zadržali stanje prikaza. Prazan niz briše prilagođenu pogrešku, dok izvorne provjere obveznosti i formata ostaju na snazi.
- `Input` automatski povezuje poruke. Neovisne izvorne kontrole mogu nakon montiranja pozvati `const unbind = inputFeedback(input)`, primjerice odabirnik datoteke za profilnu sliku. Prije uklanjanja pozovite `unbind()`.
- Rezultat koji ovisi o više polja može se definirati pozivanjem `errorBox('EditError')` za stvaranje čvora poruke na razini obrasca. Obrazac u njega upisuje tekst pri neuspjehu, a briše ga pri ponovnom unosu ili pokušaju. Mrežne iznimke i neuspjeli spremanje ne mijenjaju izvorno stanje valjanosti polja.
