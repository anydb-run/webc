# Inntakssvið fyrir símanúmer með leitbarri lands- eða svæðiskóða

Notaðu [SelectSearch](https://webc.site/zh/ui/SelectSearch) til að sía eftir svæðiskóða, svæðisheiti á núverandi tungumáli, ensku heiti eða tveggja stafa svæðiskóða. Veldu með örvunum upp og niður, staðfestu með Enter og hættu með Esc. Það er einnig hægt að líma heilt númer með plúsmerki inn í símanúmerasviðið.

```js
const phone = InputPhone(form)
phone.init('Símanúmer')
phone.setName('checkout')
```

```js
const { input, init, number, selection, unmount } = InputPhone(
  form, '+14165550123', 'CA+1'
)
init('Símanúmer', '4165550123')
input.required = true
// Send number() when the form is submitted.
```

- Þriðja stillingin í `InputPhone(dom, value = '', selected = '')` ákvarðar svæði og svæðiskóða. Upphafsgildið getur verið staðbundið númer eða heilt númer sem byrjar á +; heilt númer er skipt eftir lengsta svæðiskóðanum.
- `init(label, hint?)` uppfærir merkingu og leiðsögn símanúmersins á staðnum. Þegar tungumál viðmótsins er skipt er svæðisheitið uppfært með `Intl.DisplayNames` í vafranum.
- `input` er inntakssvið fyrir staðbundið númer. Þegar svæðiskóði er skiptir losar einnig `input`-atburður frá þessu inntakssviði.
- `number()` skilar númerastrengi með plúsmerki og svæðiskóða, án bils, sviga og bandategna en með leiðandi núllum. Ef svæðiskóðinn er ógildur, staðbundið númer er autt, númerið inniheldur ekki tölustafi eða heildarlengd þess fer yfir 15 tölustafi skilar hún tómar streng. Númerareglur fyrir hvert svæði eru sannreynar af viðskiptaaðilanum.
- `selection()` skilar valkosti sem samanstendur af svæðisauðkenni og svæðiskóða, til dæmis `CA+1`. Ef gildið er sent aftur við endurupphengingu er hægt að greina á milli svæða sem deila sama svæðiskóða.
- `preference()` skilar völdu svæðisauðkenni og tómum streng þegar svæði er áætlað sjálfkrafa. Ef gildið er sent aftur við endurupphengingu varðveitist sjálfvirk samsvörun.
- `unmount()` lokar fellilistanum, afléttir tengingu við geymsluna og fjarlægir hnút, hlustanir og tungumálapöntun.

## Sjálfgefinn svæðiskóði og staðbundin minning

Ef hvorki upphaflegt númer né svæði eru tilgreind er fyrst leitað að skrá með sama nafni. Ef engin slík skrá er til staðar er núverandi tungumál `LANG` úr [$i18n](https://webc.site/zh/ui/$i18n) notað til að áætla algengt svæði með [country](https://webc.site/zh/ui/country). Til dæmis er +86 valið fyrir `zh`, +886 fyrir `zh-TW` og +81 fyrir `ja`. Ef svæðið kemur ekki fyrir í skilaboðalistanum er +86 notað. Aðeins autt inntakssvið sem ekki hefur verið breytt fylgir tungumálinu og skiptir um sjálfgefinn svæðiskóða.

Sjálfgefið er hvorki lesið né skrifað í staðbundna geymslu. Eftir að `setName('checkout')` hefur verið kallað er `name` inntakssviðsins `checkout` og nýlegasta völd svæði, svæðiskóði og staðbundið númer eru vistað í `webc:phone:checkout` með [storeBind](https://webc.site/zh/ui/storeBind). Innsæi með sama nafni samstillast á sama síðu og milli flipa á sama uppruna. Sjálfstæð svið, svo sem fyrir móttökuaðila og samskipti, ættu að nota önnur nöfn.

Að eyða númerinu heldur svæðiskóðanum. `setName('')` stöðvar samstillingu en varðveitir núverandi gildi og fyrri skrár. Númerið er vistað sem ódulkóðuð texta í vafranum, svo gæta þarf varúðar þegar tæki er deilt.

## Uppruni svæðiskóða

Svæðiskóðarnir hafa verið safnaðir samkvæmt [alþjóðlegum símakóðum Alibaba Cloud](https://help.aliyun.com/zh/sms/product-overview/dialing-codes) og [svæðiskóði Nýja Holland í Karíbhafssvæðinu +599](https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-OB.1190-2020-OAS-PDF-E.pdf#page=26) hefur verið bætt við samkvæmt [lista yfir áfangastaði skilaboða](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland). Listinn er vistaður staðbundið, en raunverulegt sendimörk ráðast af því hvaða skilaboðaþjónusta er virkjuð.
