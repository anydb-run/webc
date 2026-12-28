# Likvoglasa eniga kampo kun flotanta etikedo

Eniga kampo kun flotanta etikedo, realigita per nura CSS: kiam nenio estas enigita, la etikedo centriĝas kiel loktena indiko; kiam la kampo ricevas fokumon aŭ jam enhavas enhavon, ĝi glate skalas kaj leviĝas al supra etikedo; samtempe estas eksportita malpeza alkroĉa funkcio, kiu ĉe ŝanĝo de lingvo refreŝigas surloke la etikedon kaj la indikon sen perdi la enigitan enhavon kaj la fokuson.

## Ĉefaj punktoj pri integriĝo

Montado bezonas nur ujon. Defaŭlte estas kreita malplena teksta kampo. `init(label, hint?)` unufoje agordas la flotan etikedon kaj la fokusan indikon; la eniga valoro, devigeco kaj malaktiva stato estas rekte regataj per la natura eniga kampo. Antaŭ forigo de la formularo, alvoku `unmount()`.

Por pasvortoj oni povas uzi [InputPassword](https://webc.site/zh/ui/InputPassword), kaj por kontrolkodoj [InputCode](https://webc.site/zh/ui/InputCode). La pasvorta kampo kaj la kontrolkoda kampo ligita al ekzistanta konto rendas `[input, init, unmount]`.

## Ekzemplo de uzo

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

En statika HTML-paĝo oni povas rekte skribi la jenan strukturon por reuzi la stilojn de nura CSS:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span class="LgEllipsis">Email</span>
</label>
```

## Interfaco kaj parametroj

- `Input(dom, val = '', type = 'text', cls = '')`: montas `<label class="Input">` al `dom` kaj rendas `[ipt, init, unmount]`
- `ipt`: la natura `<input>`-elemento; oni povas rekte legi aŭ skribi ĝian `.value` aŭ agordi `.disabled = true`
- `init(label, hint?)` ĝisdatigas la tekston surloke, konservante la enigitan enhavon kaj la fokuson. Se la indiko estas preterlasita, la malnova indiko estas forigata, sed la spacoj bezonataj por CSS-statosŝanĝoj restas.
- `unmount()`: malkroĉas la nodon kaj purigas ĝin

## Stilaj klasoj kaj statoj

- `.Input`: defaŭlte likvoglasa eniga kampo kun alto de `52px`, subtenante RTL-lokigon kaj fokus-ringon ĉe hoverado
- `.Input.Sm`: kompakta versio kun alto de `42px` kaj `10px`-rondigitaj anguloj, taŭga por ilbaroj kaj kombinitaj formaj vicoj
- `.Input.Mono`: la enigita enhavo ŝanĝiĝas al monospaca tiparo `--font-mono`, dum la etikedo konserviĝas en ordinara sen-serifa tiparo
- `.Input.Err`: stato de erara kontrolado; la rando, la fokusa ringo, la kursoro kaj la flotanta etikedo ĉiuj uniforme ŝanĝiĝas al averta ruĝo
- `input:disabled`: aŭtomate montras la malaktivigitan staton kun duontravidebla griza fono kaj malaktivigita kursoro

## Kombinita eniga kampo

- `.InputStack` vertikale ordigas formularajn regilojn, tiel ke erarindikoj sekvas rekte la korespondajn enigajn kampojn. La interspaco estas ŝanĝebla per `--input-gap`.
- `.InputRow` flankmetas la enigan kampon kun regiloj kiel regionkoda elektilo kaj kontrolkoda butono; la eniga kampo okupas la restan larĝon.
- De `Input/action.js` oni defaŭlte importas `inputAction` por uzi ĝin kun [Btn](https://webc.site/zh/ui/Btn). `inputAction(dom, icon, value?, type?, cls?)` rendas `{ input, init, row, button, unmount }`. Transdonu la klasnomon de la butona ikono, kaj poste difinu por la butono alireblan nomon kaj agadon je klako. La ŝaltilo por montri pasvorton kaj la datuma elektilo uzas la saman strukturon.
- Kiam kombinita vico ricevas ankaŭ `.InputGroup`, la erarindikoj estas metataj sub la tuta vico. La regionkodo, la kontrolkoda butono kaj la ŝaltilo por montri pasvorton restas sur siaj lokoj.

## Erarindikoj

Dum enigo la malnova indiko estas kaŝata. La jam plenigitaj enhavoj estas kontrolataj laŭ formato ĉe forigo de la fokuso; malplenaj devigaj kampoj ricevas indikon ĉe sendado aŭ ĉe alvoko de `reportValidity()`. Se pluraj kampoj samtempe eraras, la fokuso revenas al la unua erara kampo. La indiko estas ligita al la eniga kampo per `aria-errormessage`, konservante ekzistantan `aria-describedby`.

```js
const [name, label, drop] = Input(form),
  check = () => {
    const message = name.value.includes('@') ? 'Uzantonomo ne rajtas enhavi @' : ''
    inputValidity(name, message, false)
  },
  unmount = $un([$on(name, 'input', check), drop])

label('Uzantonomo')
inputRequired(name)
```

- `inputRequired(input)` difinas devigan kampon. Se ordinara teksta kampo ne havas propran formatkontrolon, ĝi ankaŭ blokas tute blankan enhavon. Ĉe pasvortoj la spacoj enigitaj de la uzanto estas konservataj.
- `inputValidity(input, message, show?)` tuj ĝisdatigas la naturan kontrolon kaj rendas la nun montratan indikon. Dum enigo transdonu `false` por prokrasti la montradon; en situacioj kiuj postulas tujan indikon, ekzemple ĉe elekto de malĝusta dosiero, transdonu `true`. Ĉe ŝanĝo de lingvo preterlasu la trian parametron por konservi la montradon. Malplena ĉeno forigas la propran eraron, sed la naturaj kontroloj pri devigeco kaj formato plu validas.
- `Input` aŭtomate ligas la indikon. Por sendependaj naturaj regiloj oni povas post montado alvoki `const unbind = inputFeedback(input)`, ekzemple por dosier-elektilo de profilbildo. Antaŭ forigo alvoku `unbind()`.
- Rezultojn determinatajn kune de pluraj kampoj oni povas krei per `errorBox('EditError')` kiel formularnivelan indikan nodon; la formularo skribas tekston en ĝin ĉe malsukceso kaj malplenigas ĝin post nova enigo aŭ provado. Retaj misfunkcioj kaj malsukcesaj konservadoj ne ŝanĝas la naturan validecon de la kampoj.
