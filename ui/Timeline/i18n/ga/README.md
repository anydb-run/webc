# Náigheal nascleanúna amthrátha cártaí dátaí grúpáilte de réir bliana

Liosta cártaí dátaí grúpáilte de réir bhliana do liostaí alt blag agus do logaí leagain; ar an deisce, is barra taobh shéasta é, ach ar scáileán caol (`<= 860px`) ísleoidh sé go gnáthliosta ar leithead an leathanaigh; tacaíonn sé le renderáil CSR agus le hiodráitiú statach SSG.

## Príomhphointí nasctha

Úsáidtear liosta grúpaí mar fhoinse sonraí don líne ama. Tar éis `onPick(href, name)` a sheoladh, láimhseálann an feidhmchlár an t-aistriú. Nuashonraíonn `init(title, group_li)` an teideal, na grúpaí bliana agus an t-iomlán go comhuaineach. Nuashonraíonn `setActive(indexOrHref)` an mhír reatha ar leithligh. Ní gá ach `timelineHydrate(root)` a ghlaodh ar leathanach statach chun an scagadh clibeanna a ghlacadh chucu féin.

## Sampla úsáide

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const [init, setActive, unmount] = Timeline(host, navigate)
init('Blag', [
  ['2026', [['Scaoileadh an innill', '12-06', '/blog/release', true, '2026-12-06']]]
])

// Hiodráitiú céimnitheach ar an DOM shatach (scagaire anuasach lipéad a shuiteáil)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Paraiméadair agus aschur

- Cuireann `Timeline(dom, onPick = null, extraRender = null)` `[init, setActive, unmount]` ar ais.
- Nuashonraíonn `init(title, group_li)` an teideal, na grúpaí agus an líon. Is é `[bliain, liosta alt]` gach grúpa, agus is é `[teideal, dáta, nasc, an bhfuil roghnaithe, dáta ISO]` gach alt; is teaghrán folamh é an nasc mar réamhshocrú, is bréagach an roghnú mar réamhshocrú, agus má fhágtar an dáta ISO ar lár, úsáidtear an téacs dáta atá le feiceáil.
- Nuashonraíonn `setActive(indexOrHref)` an mhír reatha de réir innéacs ag tosú ó nialas nó de réir an tseoladh naisc. Má sheoltar `onPick(href, name)`, cuireann cliceáil ar an gcárta cosc ar an aistriú dúchasach agus glaoitear ar aisghairm; tar éis don aisghairm filleadh, socraíonn an feidhmchlár an nascleanúint.
- Faigheann `extraRender(act)` an nód sa limistéar oibríochta ar an gcéad mhúscailt; is féidir cnaipe nó comhpháirt a chur leis agus feidhm ghlanta a thabhairt ar ais.
- Onnmhairiú ainmnithe `timelineHydrate(root)`: hiodráidigh an roghchlár anuas `.TagFilter` a thagann go díreach ón SSR mar `ui/TagFilter`, folaigh na cártaí nach bhfuil ag teacht agus na blianta folmha de réir `data-tag` an chárta, agus tabhair ar ais an fheidhm dífheistithe.
