# Comhpháirt éadrom sábháilte do rindreáil Markdown

Rindreáiltear téacs Markdown mar nód leagan amach gán-ual ar ghanvás, scagtar prótacail naisc contúirteacha agus cuirtear bloic `Code` agus cnaipe cóipeála isteach.

## Príomhphointí nascachta

Ní gá ach coimeádán agus téacs Markdown a sheoladh isteach chun an príomhábhar a thaispeáint; suiteáiltear bloic chóid agus an cnaipe cóipeála ag an gcomhpháirt. Má tá HTML statach cruthaithe cheana ag an gcóras glaoite, bain úsáid as `mdHydrate(root)` chun na bloic chóid a ghlacadh, agus dúbailt an phríomhábhair a sheachaint.

## Sampla úsáide

```js
const [setMd, unmount] = Md(host, '# Teideal\n\nTéacs príomha')
```

Taispeántar an téacs cóid láithreach. Nuair a bhfuil bloc cóid le bheith ann, luchtófar `Code` agus `Copy`; fad is atá siad ag luchtú, taispeántar `Load` beag sa chúinne uachtarach ar dheis. Fiú má theipeann ar an luchtú, is féidir téacs a roghnú go lámhach. Cruthaigh roghanna léirithe trí `mdOptions()` ó [markdown](https://webc.site/zh/ui/markdown), agus cuir iad ar fáil mar an ceathrú paraiméadar. Glaoigh `setMd(next_md, next_opt)` chun an ábhar a nuashonrú, agus `unmount()` chun é a dhíshuiteáil.

## Iléaráid phróiseas sa dhoiciméad céanna

Scríobhfar gach léaráid i mbloc `mermaid` ar leith. Tarraingíonn an chéad léaráid íoslódáil an tseomraíochta; roinneann na léaráidí eile an t-íoslódáil chéanna. Le linn an fhanachta, taispeántar [Load](../Load/) in áit gach léaráide. Ní íoslódálfar an tseomraíocht i ríomhaireachtaí nach bhfuil aon léaráid phróiseas iontu.

Mar shampla, is féidir uimhreacha nód céanna a úsáid sna léaráidí seo a leanas gan cur isteach ar a chéile.

```mermaid
flowchart LR
  A[Cuir in eagar an ábhar] ==>|Sábháil| B[Gin an leathanach]
```

```mermaid
graph LR
  A[Sos an leathanach] ==>|Luchtaigh de réir riachtanais| B[Taispeáin an léaráid phróiseas]
```

Má theipeann ar luchtú an mhodúil, mura dtacaítear le cineál an léaráide, nó mura bhfuil aon nód sa léaráid, coinnítear an foinsechód comhfhreagrach. Tar éis an t-ábhar a nuashonrú nó an comhpháirt a dhíshuiteáil, ní athscríobhann tascanna íoslódála sheana an t-ábhar nua.

## Paraiméadair agus Aschruithe

- Is é `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` an t-iompú réamhshocraithe: suiteáiltear coimeádán an doiciméid agus filleann sé `[setMd, unmount]`. Athraíonn `setMd(next_md, next_opt)` an príomhábhar agus na roghanna.
- Is féidir bloic chóid a shaincheapadh le `codeMount(host, code, lang)`. Is é `host` an nód áitbhreithe don bhloc chóid, is é `code` téacs an chóid, agus is é `lang` comhartha teanga an fhairge. Úsáidtear an dara réad den luach a thugtar ar ais mar fheidhm dhíshuiteála. Má chuirtear an cúltarraingt seo isteach, glactar faoi gach bloc chóid, lena n-áirítear léaráidí próiseas.
- Glacann `opt` le roghanna léirithe ó [markdown](https://webc.site/zh/ui/markdown), lena n-áirítear `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` agus `font_url`.
- Faigheann an fheidhm ar ais roghnach `onTitle(title)` an chéad cheann scríofa leibhíl 1 ag an gcéad léiriú agus gach uair a athraítear an príomhábhar. Mura bhfuil ceann scríofa ann, faightear sreang fholamh. Is féidir é a úsáid go díreach chun teideal pop-up a nuashonrú.
- Mura bhfuil de dhíth ort ach an ceann scríofa agus na mietadáin a léamh, allmhairigh `mdBrief` ó `@webc.site/ui/markdown.js` chun stíleanna na gcomhpháirteanna a sheachaint.
- Is é `mdSplit(md_text = '')` an t-iompú le hainm: baintear an chéad cheann scríofa `# ` amach mar achoimre, agus filleann sé `[brief, body, meta]`.
- Is é `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` an t-iompú le hainm: léirítear an t-ábhar go díreach sa nód a shonraítear agus filleann sé feidhm glantacháin.
- Easpórtáil ainmnithe `mdHydrate(root)`: luchtóidh sé an tseomraíocht agus an cnaipe cóipeála do léaráidí próiseas agus do bhloic chóid ghnátha ar leathanach statach faoi seach. Athchuireann an fheidhm dhíshuiteála a thugtar ar ais na nódanna bhunaidh.
