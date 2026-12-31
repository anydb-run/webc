# Tionscar graf sreabhadh Mermaid go SVG

Sa raon taispeána, athraigh na ga ciste, athchúisíocht teip agus grúpaí seirbhíse, agus eagar an foinse chun roghlúnú a fhéachaint. Coimeádann gach sampla a mhodhduithe go huathráthach; cliceáil ar «An Sampla a Athshocrú» chun an sampla reatha a athshocrú amháin.

Is féidir le brabhsálaí agus le taobh freastalaí an dá chuid graf sreabhadh a ghiniúint go díreach, gan gá le heiliméidí an leabhair a roghnú. Ní lódálfar an t-innleabhair ach amháin nuair a mbuaileann an gcomhpháirt Markdown `Md` ar bhloc códa `mermaid`.

```js
const svg = mermaid(`flowchart TD
  subgraph api["Ciseal rochtana"]
    direction LR
    A["Geata<br>9000"] --> B["Seirbhís"]
  end
  B ==>|Scríobh| C[("Stóráil")]`)
```

- Filleann `mermaid(src)` téacs SVG go sinchrónach. Nuair nach dtacaítear leis an gcineál grafa nó nach bhfuil nóid ann, filltear téacs folamh, agus coinníonn `Md` an bloc códa bhunaidh.
- Scrúdaíonn `isFlowchart(src)` díreach ráiteas `flowchart` nó `graph`; nuair a chuirtear isteach é ina aonair, ní lódáiltear cód an leagan amach ná an tarrachta.
- Má theastaíonn uait comhordanáidí na dNóid a léamh, glaoch ar `parseFlow(src)`, `layoutGraph(parsed)` agus `renderSvg(layout)` as ord. Ar éirill parsála, fillann `parseFlow` `null`.

## Leagan amach

- Tacaítear le `TD`, `TB`, `BT`, `LR`, `RL`. Is féidir treo a shainiú ar leith do ghrúpaí neachta leis `direction`.
- Tá tiomnaíocht an ghrúpa suite os cionn na teorann, agus tá an chodán gearr ar an taobh clé comhlíne leis an teorainn. Baineann línte tras-chiseal le ciseal láir ón taobh lasmuigh. Ar scáileán ingearach, is féidir scroll lárshreang a dhéanamh laistigh de ghraf `Md`.
- Ní gá spásanna a chur isteach ar thaobhanna na gceangal, mar shampla `A-->B`. Úsáid `A & B --> C` chun ga a chomhcheangal, agus `A -.->|athchúis| A` chun lúb féin a tharraingt.
- Is féidir le noduithe línte a bhriseann trí úsáid a bhaint as `<br>`, `\n`, nó líne nua laistigh de chomhairim. Taispeántar an chéad líne mar ainm, agus taispeántar na línte ina dhiaidh sin i gclód níos lú mar mhíniú.
- Tacaítear le dronuillinn, dronuillinn le cornaí cruithneacha, cailseip, cilindear, rombós, críos agus nód fo-sreabhadh, in éine le línte ríomhaire, briseáil, troma agus saigheada déthreoíocha.

Is féidir noduithe a scríobh mar `A@{ shape: cyl, label: "数据库" }` freisin. Taispeántar lipéid le dronchí do chruthanna gan tacaíocht. Is féidir líonraí a chur le ceangail; ní déantar aon chúram le haibhrithe ná le cuaireanna saincheaptha faoi láthair.

## Leathnú agus Seiceáil

- Nuair a chuirtear sintíse noduithe leis, cláraigh na comharthaí tosaithe agus deirthe agus ainmneacha na ngnéas sa tábla cruthanna i `node.js`. Cuir an comhartha tosaigh níos faide roimh an comhartha tosaigh níos giorra, mar shampla comhoibríonn `[[` sula ncomhoibrítear `[`.
- Tá `scan.js` freagrach as teorainneacha abairteanna, airíochtaí agus lipéid a aithint. Coimeádann sé comhairim, séimicair agus línte nua laistigh de chomhairim, agus is féidir lúba a niallú i luachanna airíochtaí. Seiceálann `style.js` stíl go hannamh fós.
- Úsáideann `rank.js` stac léir chun noduithe a thrasnaí, agus ní bhaintear ach ceangail ar ais agus ceangail dhúbailte amach nuair a ríomhtar ranganna. Deirtear ar `route.js` portanna a dháileadh de réir na gceangal bunúise, agus ní samplaítear cuaireanna ach nuair a bhfuil lipéid ceangal i láthair sa ghraf.
- Iar mhodhnuithe ar an tsintís nó ar an leagan amach, rith `bun test test/mermaid.test.js test/dist.test.js` chun struchtúr an ghraif, comhordanáidí agus méid na n-iontrálacha ar iarratas a sheiceáil. Úsáid an taispeánant ar an péidíne chun ga, lúb féin agus grúpaí a athsheiceáil.

## Scéim dhath

Tá an grúpa is himirthe agus comaid na línte trédhearc, tá grúpaí neachta liath éagsúil, agus tá cúlra bán ag nódí. Bhriseann línte ag teorainn na gcomad, chun cosc a chur orthu dul trí théacs. Ní úsáidtear scáth go háthrom.

- Sainmhíníonn `--mmd-border` teorainn choiteann do ghrúpaí agus do nódí.
- Sainmhíníonn `--mmd-accent` an chodán gearr ar an tiomnaíocht, línte troma agus a gcomaid; go háthrom, leanann sé príomhdath an láithreáin `--c-main`. Sainmhíníonn `--mmd-line` línte gnátha.
- Sainmhíníonn `--mmd-fg` agus `--mmd-sub` príomhtéacs agus téacs eolais faoi leith. Úsáideann comaid línte measc-throm, agus tá an teorainn ar an gcéimd dath leis an téacs; socrítear leithead líne de réir troma na gcléibh téacs. Úsáideann comaid línte troma an príomhdath, agus úsáideann comaid ghnátha dath an téacs eolais.
- Sainmhíníonn `--mmd-group` dath an chúlra do ghrúpaí neachta, agus `--mmd-card` dath an chúlra do nódí. Is féidir le `--mmd-node` dath an chúlra do nód a chur os cionn.
- Tá scéim dhath nód, sainmhínithe le `style` nó `classDef` sa ghraf, os cionn an stíl bhreisne.
