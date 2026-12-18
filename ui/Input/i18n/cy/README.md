# Blwch Mewnbwn Gwydr Hylifol â Label Yn Arnofio

Blwch mewnbwn label yn arnofio a gyflwynir gan CSS pur; pan nad oes unrhyw beth wedi'i fewngofnodi, mae'r label wedi'i ganolbwyntio fel arwydd yn cymryd lle, ac pan gael ffocws neu pan fydd cynnwys eisoes yno, mae'n chwyddo ac yn symud i fyny'n esmwyth i fod yn label ar y brig; ar yr un pryd mae'n allforio ffwythiant gosod ysgafn, fel y gellir diweddaru'r label a'r arwyddion yn eu lle pan newid iaith heb golli'r cynnwys a fewngofnodwyd na'r ffocws.

## Enghraifft o Ddefnydd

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

Gellir hefyd ysgrifennu'r strwythur canlynol yn uniongyrchol mewn tudalen HTML statig i ailddefnyddio'r arddulliau CSS pur:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span>Email</span>
</label>
```

## Rhyngwyneb a Pharamedrau

- `Input(dom, val = '', type = 'text', cls = '')`: yn gosod `<label class="Input">` ar `dom` ac yn dychwelyd `[ipt, set, unmount]`
- `ipt`: elfen `<input>` wreiddiol, gellir darllen a ysgrifennu `.value` yn uniongyrchol neu osod `.disabled = true`
- `set(label, hint?)`: yn diweddaru testun y label yn arnofio yn ei le; pan gyflwynir `hint`, mae'n diweddaru'r arwydd eilaidd ar ffocws ar yr un pryd (os na gyflwynir neu os yw'n wag, mae'n cadw `' '` yn awtomatig er mwyn sbarduno newid cyflwr CSS)
- `unmount()`: yn dadgosod y nod a glanhau

## Dosbarthi Arddull a Disgrifiadau Cyflwr

- `.Input`: blwch mewnbwn gwydr hylifol â uchder `52px` yn ddiofyn, sy'n cefnogi lleoliad logeg RTL a cholofn ffocws arnofiol
- `.Input.Sm`: uchder cryno o `42px` a chorneli crwn o `10px`, yn addas ar gyfer bariau offer a rhesi ffurflen gyfun
- `.Input.Mono`: mae'r cynnwys a fewngofnodir yn newid i ffont lled-fain `--font-mono`, tra bod y label yn cadw'r ffont sans-serif arferol
- `.Input.Err`: cyflwr gwirio gwall; mae'r ffin, y colofn ffocws, y cwrl a'r label yn arnofio i gyd yn newid i goch rhybudd
- `input:disabled`: mae'n ymddangos yn awtomatig mewn cyflwr analluog â chefndir llwyd hanner tryloyw a chwrl analluog
