# Peldošo etiķešu šķidra stikla ievades lauks

Ar tīru CSS īstenots peldošo etiķešu ievades lauks: pirms ievades etiķete ir centrēta un kalpo kā vietas aizpildītājs, bet, kad lauks tiek fokusēts vai tajā ir saturs, tā plūstoši samazinās un pārvietojas uz augšu. Tiek nodrošināta arī viegla pievienošanas funkcija, kas, mainot valodu, atjaunina etiķeti un norādes uz vietas, nezaudējot ievadīto saturu un fokusu.

## Lietošanas piemērs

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

Ari statiskā HTML lapā varat tieši rakstīt šādu struktūru, lai atkārtoti izmantotu tīra CSS stilus:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span>Email</span>
</label>
```

## Saskarne un parametri

- `Input(dom, val = '', type = 'text', cls = '')`: pievieno `dom` elementam `<label class="Input">` un atgriež `[ipt, set, unmount]`
- `ipt`: natīvs `<input>` elements; varat tieši lasīt vai rakstīt `.value` vai iestatīt `.disabled = true`
- `set(label, hint?)`: atjaunina peldošo etiķeti uz vietas; ja tiek norādīts `hint`, vienlaikus atjaunina arī sekundāro norādi fokusēšanas brīdī (ja tas nav norādīts vai ir tukšs, automātiski tiek saglabāts `' '`, lai aktivizētu CSS stāvokļa pārslēgšanu)
- `unmount()`: atinstalē mezglu un veic tīrīšanu

## Stila klases un stāvokļu apraksts

- `.Input`: noklusējuma `52px` augstuma šķidra stikla peldošo etiķešu ievades lauks, kas atbalsta RTL pozicionēšanu un fokusēšanas apgaismojuma efektu
- `.Input.Sm`: kompakts `42px` augstuma lauks ar `10px` noapaļotiem stūriem, piemērots rīkjoslām un veidlapu rindu elementiem
- `.Input.Mono`: ievades saturs tiek pārslēgts uz monospaces fontu `--font-mono`, bet etiķete saglabā parasto bezserifu fontu
- `.Input.Err`: kļūdas validācijas stāvoklis; rāmis, fokusēšanas apgaismojums, kursors un peldošā etiķete tiek pārslēgti uz brīdinošu sarkano krāsu
- `input:disabled`: automātiski tiek parādīts neaktivizēts stāvoklis ar puscaurspīdīgu pelēku fonu un neaktivizētu kursoru
