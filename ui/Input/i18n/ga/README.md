# Bosca iontrála gloine leachtach le lipéad snámhach

Bosca iontrála le lipéad snámhach curtha i gcrích le CSS glan. Nuair nach bhfuil aon rud iontráilte, bíonn an lipéad láraithe mar threoir áitbhreithiúnaigh; nuair a fhaigheann sé fócas nó nuair a bhíonn ábhar ann cheana, líonraíonn sé agus snámhaíonn sé suas go réidh mar lipéad barr. Easpórtáiltear feidhm éadrom nascaithe freisin, a nuashonraíonn an lipéad agus an treoir in situ nuair a athraítear teanga, gan an t-iontráil ná an fócas a chailleadh.

## Príomhphointí nascailte

Ní gá ach an coimeádán le haghaidh nascála. Gineann sé bosca téacs folamh go réamhshocraithe. Socraíonn `init(label, hint?)` an lipéad snámhach agus an leideadh fócasaithe uair amháin; rialaítear an luach ionchuir, an riachtanas agus an staid mhíchumtha go díreach trí bhosca ionchuir nádúrtha. Glaoigh ar `unmount()` sula ndíolann tú an fhoirm.

Feadar [InputPassword](https://webc.site/zh/ui/InputPassword) a úsáid don fhocal faire, agus [InputCode](https://webc.site/zh/ui/InputCode) don chód deimhnithe. Tugann bosca focal faire agus bosca cód deimhnithe atá ceangailte le cuntas atá ann cheana `[input, init, unmount]` ar ais.

## Sampla úsáide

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

Is féidir an struchtúr seo a leanas a scríobh go díreach i leathanach HTML statach chun na stíleanna CSS glana a athúsáid:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span class="LgEllipsis">Email</span>
</label>
```

## Comhéadan agus paraiméadair

- `Input(dom, val = '', type = 'text', cls = '')`: nascann sé `<label class="Input">` le `dom` agus tugann sé `[ipt, init, unmount]` ar ais
- `ipt`: an dúil bhunaidh `<input>`; is féidir `.value` a léamh agus a scríobh go díreach, nó `.disabled = true` a shocrú
- `init(label, hint?)` nuashonraíonn an téacs in situ, agus coinníonn sé an t-ábhar a cuireadh isteach agus an fócas. Má fhaightear an leideadh ar lár, scriostar an seanleideadh, ach coinnítear an spás atá riachtanach d'athrú staid CSS.
- `unmount()`: dí-nascann an nóid agus glanann sí suas

## Clasaí stíle agus cur síos ar stádais

- `.Input`: bosca iontrála snámhaigh ghloine leachtach leis an airde réamhshocraithe `52px`; tacaíonn sé le suíomhú de réir loighce RTL agus le hálainn fhócas nuair a bhíonn an peannán á shnámhú
- `.Input.Sm`: airde ghnáthchomhtháite `42px` agus cúinneanna cruinne `10px`; oiriúnach do bharraí uirlisí agus do shraitheanna foirme comhcheangailte
- `.Input.Mono`: athraíonn an t-ábhar iontrála go clón coithcheangailte `--font-mono`; coinnítear an lipéad i gclón gan-sliogáin ghnáth
- `.Input.Err`: staid fíoraithe earráide; athraítear an maoirín, an t-álainn fhócas, an t-iompróir agus an lipéad snámhach go dearg rabhaidh go léir
- `input:disabled`: léirítear go huathoibríoch staid mhíchumtha le cúlra liath leathshoiléir agus iompróir mhíchumtha

## Boscaí ionchuir chumaiscthe

- `.InputStack` eagraíonn rianais foirme go ingearach, ionas go mbeidh an leideadh earráide díreach faoin mbosca ionchuir chomhfhreagrach. Is féidir an spásáil a athrú trí `--input-gap`.
- `.InputRow` taispeánann an bosca ionchuir in ord cothrománach le rianais amhail roghnóir réigiúin agus cnaipe cód deimhnithe; glacann an bosca ionchuir an leithead atá fágtha.
- Importáiltear `inputAction` go huathoibríoch ó `Input/action.js`, agus úsáidtear é in éineacht le [Btn](https://webc.site/zh/ui/Btn). Tugann `inputAction(dom, icon, value?, type?, cls?)` `{ input, init, row, button, unmount }` ar ais. Cuir ainm catagóire deilbhín an chnaipigh isteach, ansin socraigh ainm rochtana agus iompar cliceála don chnaipe. Úsáideann an t-aisclog taispeána focal faire agus an roghnóir dáta an struchtúr céanna.
- Nuair a chuirtear `.InputGroup` leis an líne chumaiscthe, cuirtear an leideadh earráide faoin líne iomlán. Fanann an roghnóir réigiúin, an cnaipe cód deimhnithe agus an t-aisclog taispeána focal faire ina suíomhanna bunaidh.

## Leideadh earráide

Folaítear an seanleideadh agus ionchur á dhéanamh. Seiceáiltear formáid an t-ábhair atá líonta nuair a chailleann an bosca a fhócas; tugtar leideadh do réimsí riachtanacha folamha nuair a chuirtear an fhoirm isteach nó nuair a ghlaotar ar `reportValidity()`. Má bhíonn earráid i roinnt réimsí ag an am céanna, filítear an fócas ar an gcéad réimse earráide. Naisctear an leideadh leis an mbosca ionchuir trí `aria-errormessage`, agus coinnítear an `aria-describedby` atá ann cheana.

```js
const [name, label, drop] = Input(form),
  check = () => {
    const message = name.value.includes('@') ? 'Ní féidir @ a chur san ainm úsáideora' : ''
    inputValidity(name, message, false)
  },
  unmount = $un([$on(name, 'input', check), drop])

label('Ainm úsáideora')
inputRequired(name)
```

- Socraíonn `inputRequired(input)` an réimse mar riachtanach. Mura bhfuil formáid saincheaptha ag bosca gnáththéacs, bacann sé freisin ar ábhar atá folamh go hiomlán. Coinníonn focal faire na spásanna a chuir an t-úsáideoir isteach.
- Nuashonraíonn `inputValidity(input, message, show?)` an seiceáil nádúrtha láithreach agus tugann sé an leideadh atá á thaispeáint faoi láthair ar ais. Cuir `false` isteach agus ionchur á dhéanamh chun an taispeáint a chur ar athló; cuir `true` isteach i gcásanna ar nós comhad mícheart a roghnú nuair a bhíonn gá le leideadh láithreach. Nuair a athraítear an teanga, fág an tríú paraiméadar ar lár chun staid an taispeántais a choinneáil. Má chuirtear string folamh isteach, scriostar an t-earráid shaincheaptha, ach fanann an seiceáil riachtanach agus formáide nádúrtha i bhfeidhm.
- Naiscíonn `Input` an leideadh go huathoibríoch. Is féidir rianais nádúrtha neamhspleácha a ghlaonn ar `const unbind = inputFeedback(input)` tar éis nascailte, mar shampla roghnóir comhad pictiúir phróifíle. Glaoigh ar `unbind()` sula mbíonn sé bainte.
- Chun toradh a bhíonn á chinneadh ag roinnt réimsí a láimhseáil, úsáid `errorBox('EditError')` chun nóid leideadh leibhéal foirme a chruthú. Scríobhann an fhoirm an téacs ann nuair a theipeann; nuair a dhéantar ionchur nua nó iarracht eile, folaítear é. Ní athraíonn fadhbanna líonra ná teip sábhála bailíocht nádúrtha na réimsí.
