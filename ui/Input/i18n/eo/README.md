# Likvoglasa eniga kampo kun flotanta etikedo

Eniga kampo kun flotanta etikedo, realigita per nura CSS: kiam nenio estas enigita, la etikedo centriĝas kiel loktena indiko; kiam la kampo ricevas fokumon aŭ jam enhavas enhavon, ĝi glate skalas kaj leviĝas al supra etikedo; samtempe estas eksportita malpeza alkroĉa funkcio, kiu ĉe ŝanĝo de lingvo refreŝigas surloke la etikedon kaj la indikon sen perdi la enigitan enhavon kaj la fokuson.

## Ekzemplo de uzo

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

En statika HTML-paĝo oni povas rekte skribi la jenan strukturon por reuzi la stilojn de nura CSS:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span>Email</span>
</label>
```

## Interfaco kaj parametroj

- `Input(dom, val = '', type = 'text', cls = '')`: alkroĉas `<label class="Input">` al `dom` kaj redonas `[ipt, set, unmount]`
- `ipt`: la natura `<input>`-elemento; oni povas rekte legi aŭ skribi ĝian `.value` aŭ agordi `.disabled = true`
- `set(label, hint?)`: ĝisdatigas surloke la tekston de la flotanta etikedo; se `hint` estas transdonita, ĝi samtempe ĝisdatigas la sekundaran fokusan indikon (se ĝi ne estas transdonita aŭ havas malplenan valoron, aŭtomate restas `' '` por stimuli la CSS-statan ŝanĝon)
- `unmount()`: malkroĉas la nodon kaj purigas ĝin

## Stilaj klasoj kaj statoj

- `.Input`: defaŭlte likvoglasa eniga kampo kun alto de `52px`, subtenante RTL-lokigon kaj fokus-ringon ĉe hoverado
- `.Input.Sm`: kompakta versio kun alto de `42px` kaj `10px`-rondigitaj anguloj, taŭga por ilbaroj kaj kombinitaj formaj vicoj
- `.Input.Mono`: la enigita enhavo ŝanĝiĝas al monospaca tiparo `--font-mono`, dum la etikedo konserviĝas en ordinara sen-serifa tiparo
- `.Input.Err`: stato de erara kontrolado; la rando, la fokusa ringo, la kursoro kaj la flotanta etikedo ĉiuj uniforme ŝanĝiĝas al averta ruĝo
- `input:disabled`: aŭtomate montras la malaktivigitan staton kun duontravidebla griza fono kaj malaktivigita kursoro
