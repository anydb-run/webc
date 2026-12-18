# Vstupní pole s plovoucím popiskem ve stylu liquid glass

Vstupní pole s plovoucím popiskem implementované čistým CSS – bez zadání je popisk vycentrovaný a slouží jako placeholder, při zaměčení nebo při existujícím obsahu se plynulým zúšením posune nahoru jako horní popisek; zároveň se exportuje lehká funkce pro připojení, která při přepínání jazyka obnoví popisek a nápovědu na místě, aniž by se ztratily vložený obsah a fokus.

## Příklad použití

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

V statické HTML stránce lze přímo napsat níže uvedenou strukturu pro opakované využití čistě CSS stylů:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span>Email</span>
</label>
```

## Rozhraní a parametry

- `Input(dom, val = '', type = 'text', cls = '')` : Připojí do `dom` element `<label class="Input">` a vrátí `[ipt, set, unmount]`
- `ipt` : Nativní element `<input>`, lze přímo číst a zapisovat `.value` nebo nastavit `.disabled = true`
- `set(label, hint?)` : Aktualizuje text plovoucího popisku na místě; při předání `hint` se synchronně obnoví sekundární nápověda zaměčení (nepředá-li se nebo je prázdná, automaticky se zachová `' '`, aby se řídilo přepínání stavu CSS)
- `unmount()` : Odpojí uzel a provede úklid

## Třídy stylů a popis stavů

- `.Input` : Výchozí vstupní pole v liquid glass stylu s plovoucím popiskem a výškou `52px`, podpora logického polohování RTL a prstence zaměčení při najetí
- `.Input.Sm` : Kompaktní výška `42px` a zaoblené rohy `10px`, vhodné pro nástrojové panely a řádky s kombinovanými formuláři
- `.Input.Mono` : Vložený obsah se přepne na monospace font `--font-mono`, popisek zůstává v běžném bezpatkovém písmu
- `.Input.Err` : Stav chybné validace – rámeček, záře zaměčení, kurzor i plovoucí popisek se jednotně přepnou na výstražnou červenou
- `input:disabled` : Automaticky zobrazí polooprůhledné šedé pozadí neaktivního stavu a neaktivní kurzor
