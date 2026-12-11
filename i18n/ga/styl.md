# Stíleanna agus treoirlínte dearaidh gan seams

Bunaithe ar theidil dhearaidh [Lg](../../ui/Lg/), ar lánra gan seams [Bg](../../ui/Bg/) agus ar chóras cnaipe [Btn](../../ui/Btn/), coinnigh stíleanna simplí agus in-athúsáidte; ná haiscriobh grádáin ná toisí arís.

## 1. Comhpháirteanna stíle bunúsacha agus teidil athúsáidte

- I gcás dathanna, grádáin agus paraiméadair leagan amach a úsáidtear i roinnt áiteanna, ba chóir tuar a thabhairt ar na hathróga lárnacha a shainmhíníonn `Lg` go hachomair in `:root` (le luachanna réamhshocraithe mar chúltaca chun réamhamharc neamhspleách aon chomhpháirte a chumasc); cuir luachanna amhairc áitiúla a n-úsáidear i gcomhpháirt amháin díreach isteach i `_.styl` na comhpháirte:
  - Leibhéil datha: `var(--c-ink, #111)`、`var(--c-txt, #333)`、`var(--c-sub, #666)`、`var(--c-meta, #86868b)`、`var(--c-line, #00000014)`
  - Cuimilt agus aiseolas: `var(--c-main, #0071e3)`、`var(--c-ok, #0a7c50)`、`var(--c-err, #dc2626)`
  - Dromchlaí agus teidil: `var(--bg-glass)`、`var(--bg-main)`、`var(--bg-head)`、`var(--sh-head)`
  - Rithim an leagan amach: `var(--w-max)`、`var(--pad-x)`、`var(--inset-x)`、`var(--sp-sec)`
- Comhchuibhigh stíleanna cnaipe trí `import '../Btn/_.js'` a úsáid i JS agus clasaí a athúsáid; tá sé toirmiscthe toisí agus cúlraí cnaipe a athshocrú i gcomhpháirteanna gnó nó in `demo/_.styl`:
  - `.Btn` / `.Btn.Main` / `.Btn.Err`: cnaipe gnáth, cnaipe príomhdhatha agus cnaipe rabhaidh
  - `.BtnC`: cnaipe uirlise snámhchiorclach `44x44px` (comhroinnte ag `Back`, `I18nBtn` agus `SearchBtn`)
  - `.BtnIco`: cnaipe deilbhín líneach `32x32px` (le `flex-shrink: 0` go huathoibríoch chun brú agus líne nua a sheachaint)
- Coinnigh cúlra deannaigh le haghaidh leathanach nó comhpháirt aonair trí `import '../Bg/_.js'` a úsáid i JS chun an lánra séidimh shilc gan seams a athúsáid; ná cóipeáil ná greamaigh cúlraí grádáin.

## 2. Raon feidhme agus seachaint coinbhleachtaí clasaí

- Scríobh na stíleanna go léir faoi chlasaí fhreomh na gcomhpháirteanna féin (mar shampla `.Card`, `.Tab`, `.Box`).
- Níl cead ag clasaí fo-eilimint laistigh de chomhpháirt a bheith ar an ainm céanna le clasaí fhreomh chomhpháirte eile, chun tras-imprisean stíle nuair a chuirtear comhpháirteanna le chéile a sheachaint:
  - Úsáid `.BoxCard` do chás inneachair pop-up `Box`, ionas nach mbeidh sé ar an ainm céanna le `.Card` de chuid chomhpháirt `Card`
  - Úsáid `.TabNav` do bharra clibeanna `Tab`, ionas nach mbeidh sé ar an ainm céanna le `.Nav` de chuid chomhpháirt `Nav` (chun oidhreacht `pointer-events: none` a sheachaint)
  - Úsáid `.Item` do mhírí léirithe `Scroll`, ionas nach mbeidh sé ar an ainm céanna le `.Card`
- Tá sé toirmiscthe `@import` a úsáid thar chomhpháirteanna in `_.styl` nó in `demo/_.styl`; tairgtar stíleanna spleách go huathoibríoch trí `import '../Other/_.js'` i JS.

## 3. Mionsonraí dearaidh gloine leachtach gan seams

- Scaoil ó dháileoga mhóra bhána: cuir an t-ábhar go díreach ar an lánra sreabhán `Bg`, agus seachain painéil mhóra bhána thromchúiseacha agus barraí barr bhána a théann trasna an leathanaigh.
- I gcás an roghchlár anuasach, úsáid an ciseal doiléir saincheaptha `.SelMenu` ó [Select](../../ui/Select/); seachain an roghchlár dúchasach `<select>` le fráma dúb ón bhrabhsálaí a nochtadh go díreach, mar go mbrisfeadh sé an craiceann.
- Sonraí gluaiseachta agus comhchuibhithe:
  - Coinnigh comhchuibheas nialasach idir imeall clé agus imeall deas an chomhpháirte liosta `.CardLi` laistigh den phop-up cuardaigh agus an bhosca ionchuir `.SearchHead` thuas
  - Ar ghléasanna gluaiseachta, comhchuibhigh pop-up an chuardaigh go dtí an barr chun an méarchlár bog a sheachaint; ná bíodh méid na gclónna sa bhosca ionchuir faoi bhun `16px` chun méadú uathoibríoch iOS a sheachaint
  - Ar scáileáin chaola, dlúthaigh an gréasán go haon cholún go huathoibríoch, chun a chinntiú go bhfuil `scrollWidth <= innerWidth` don leathanach

## 4. Ceanglais scríbhneoireachta do Stylus, foinnseacha agus acmhainní

- Ní cheadaítear `font-family` a shocrú i `.styl` ghnáthchomhpháirteanna ná i `demo/`; cuirtear an fhoinsach inathraithe ar líne don láithreán ar fad isteach go haonfhoirmeach trína réimse `css:` in [site.nt](../../site/site.nt) (is iad an fhoinsach gan dháileog `t` agus an fhoinsach comhfhaide `c` ó phacáiste foinsacha `18s` a luchtófar mar rogha réamhshocraithe); socraíonn [Bg](../../ui/Bg/) go haonfhoirmeach, trína `@layer base`, an fhoinsach dhomhanda, oidhreacht fhoinse na gcomhlaí foirme agus an aicme uirlis chomhfhaide `.Mono` (chun taispeáint nó ionchur comhfhaide a dhéanamh, cuir an aicme `Mono` leis nó bain úsáid as `<code>`/`<pre>`).
- Scríobh airíonna CSS caighdéanta; ná haiscriobh roimhshainní `-webkit-`; bain úsáid as slánuimhreacha `px` do thoisí píkséil a mhéid is féidir.
- Úsáid isteach bunúsach agus athróga amháin in Stylus; cuir cosc ar fheidhmeanna saincheaptha nó ar mheascáin chasta.
- Cuir deilbhíní na gcomhpháirteanna in `ui/<Comp>/svg/`, agus tagraigh dóibh in `_.styl` trí pháirtíocht choibhneasta `./svg/xxx.svg`; scanóidh `webc dl` agus `webc pub` iad go huathoibríoch, iad a chur isteach go díreach nó iad a bhaint agus a dhí-athdhéanamh.
