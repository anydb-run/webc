# Bosca iontrála gloine leachtach le lipéad snámhach

Bosca iontrála le lipéad snámhach curtha i gcrích le CSS glan. Nuair nach bhfuil aon rud iontráilte, bíonn an lipéad láraithe mar threoir áitbhreithiúnaigh; nuair a fhaigheann sé fócas nó nuair a bhíonn ábhar ann cheana, líonraíonn sé agus snámhaíonn sé suas go réidh mar lipéad barr. Easpórtáiltear feidhm éadrom nascaithe freisin, a nuashonraíonn an lipéad agus an treoir in situ nuair a athraítear teanga, gan an t-iontráil ná an fócas a chailleadh.

## Sampla úsáide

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

Is féidir an struchtúr seo a leanas a scríobh go díreach i leathanach HTML statach chun na stíleanna CSS glana a athúsáid:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span>Email</span>
</label>
```

## Comhéadan agus paraiméadair

- `Input(dom, val = '', type = 'text', cls = '')`: nascann `<label class="Input">` le `dom` agus filleann sé `[ipt, set, unmount]`
- `ipt`: an dúil bhunaidh `<input>`; is féidir `.value` a léamh agus a scríobh go díreach, nó `.disabled = true` a shocrú
- `set(label, hint?)`: nuashonraíonn an t-ábhar lipéad snámhaigh in situ; nuair a thugtar `hint` isteach, nuashonraítear an treoir fhócas fhoibríoch in aghaidh (nuair nach bhfuil é tugtha isteach nó nuair a bhfuil luach folamh ann, coinnítear `' '` go huathoibríoch chun an t-athrú stádais CSS a spreagadh)
- `unmount()`: dí-nascann an nóid agus glanann sí suas

## Clasaí stíle agus cur síos ar stádais

- `.Input`: bosca iontrála snámhaigh ghloine leachtach leis an airde réamhshocraithe `52px`; tacaíonn sé le suíomhú de réir loighce RTL agus le hálainn fhócas nuair a bhíonn an peannán á shnámhú
- `.Input.Sm`: airde ghnáthchomhtháite `42px` agus cúinneanna cruinne `10px`; oiriúnach do bharraí uirlisí agus do shraitheanna foirme comhcheangailte
- `.Input.Mono`: athraíonn an t-ábhar iontrála go clón coithcheangailte `--font-mono`; coinnítear an lipéad i gclón gan-sliogáin ghnáth
- `.Input.Err`: staid fíoraithe earráide; athraítear an maoirín, an t-álainn fhócas, an t-iompróir agus an lipéad snámhach go dearg rabhaidh go léir
- `input:disabled`: léirítear go huathoibríoch staid mhíchumtha le cúlra liath leathshoiléir agus iompróir mhíchumtha
