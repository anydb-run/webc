# Cruthaich diagram Mermaid mar SVG

Ann am bogsa an taisbeanaidh, faodaidh tu brannd an tasgaidh, feuchainn a-rithist ma dh'fhàillig e, agus roinneadh seirbheisean a atharrachadh; deasaich an còd tùsail gus ro-shealladh a fhaicinn. Glèidhear atharrachaidhean gach eisimpleir fa leth; nuair a bhruthas tu air 「Ath-stèidhich eisimpleir」, chan ath-stèidhich e ach an eisimpleir a tha ann an-dràsta.

Faodaidh an brabhsair agus an frithealaiche diagram a chruthachadh gu dìreach, gun fheum air eileamaidean na duilleige a ruigsinn. Cha luchdaich am pàirt Markdown `Md` an rèndaire ach nuair a nochdas bloca còd `mermaid`.

```js
const svg = mermaid(`flowchart TD
  subgraph api["Sreath ruigsinn"]
    direction LR
    A["Geata<br>9000"] --> B["Seirbheis"]
  end
  B ==>|Sgrìobh| C[("Stòras")]`)
```

- `mermaid(src)` a' tilleadh sreang SVG sa bhad. Mura h-eil an seòrsa diagram air a thaic no mura h-eil nód ann, tilleadh sreang fhalamh; cumaidh `Md` am bloca còd thùsail.
- Tha `isFlowchart(src)` dìreach a' sgrùdadh airson ainmichte `flowchart` no `graph`; nuair a thèid a thoirt a-steach leis fhèin, cha luchdaich e an leout no an còd rèndachaidh.
- Ma tha feum agad air co-chomharran nan nód a leughadh, gairm `parseFlow(src)`, `layoutGraph(parsed)` agus `renderSvg(layout)` ann an òrdugh. Ma dh'fhàilligeas an dianal, tilleadh `parseFlow` le `null`.

## Leout

- Tha `TD`, `TB`, `BT`, `LR` agus `RL` air an tacas. Faodar `direction` a chleachdadh gus stiùir fa leth a shònrachadh do fhò-bhudhnean.
- Tha tiotal na buidhne os cionn a' bhòrd, agus tha a' chloinne ghearr air an taobh chlì co-shìnte ris a' bhòrd. Bidh loidhnichean eadar-sreatha a' dol timcheall air taobh a-muigh na sreath mheadhanaich. Air sgrìn chumhang, faodaidh tu sruigh a dhèanamh gu còmhnard taobh a-staigh diagram `Md`.
- Faodaidh tu spàs a dh'fhanach air gach taobh de loidhne-cheangail, mar eisimpleir `A-->B`. Cleachd `A & B --> C` gus branndan a cheangal, agus `A -.->|Feuch a-rithist| A` gus lùb fhèin a tharraing.
- Faodaidh tu puingean a roinn ann an loidhnichean le `<br>`, `\n`, no caractar briseadh-loidhne taobh a-staigh chomharran-aghaidh. Nochdaidh an t-ainm sa chiad loidhne, agus nochdaidh am mìneachadh ann an cruth nas lugha anns na loidhnichean a leanas.
- Tha taic airson cèileagan, cèileagan le oirean cruinn, capsalan, silindearan, rombaichean, cearcallan agus nòdan fo-phròiseis, a bharrachd air loidhnichean leantainneach, briste, tiugh agus saigheadan dà-thaobhach.

Faodaidh tu puingean a sgrìobhadh cuideachd mar `A@{ shape: cyl, label: "数据库" }`. Thèid cumaidhean nach eil air an taic a shealltainn mar cheàrnagan le an leubail. Faodaidh loidhnichean-cheangail àireamhan a bhith orra; chan eil beòthalachd no lùban gnàthaichte air an làimhseachadh fhathast.

## Leudachadh agus Dearbhadh

- Nuair a chuireas tu ri sintacs nam puingean, clàraich na comharran-tòiseachaidh is -crìochnachaidh agus ainmean nan cumaidhean ann an clàr nan cumaidhean ann an `node.js`. Cuir comharran-tòiseachaidh fada ron fheadhainn ghoirid; mar eisimpleir, co-fhreagair `[[` an toiseach agus `[` às dèidh sin.
- Tha `scan.js` os cionn crìochan nam brathan, nam feartan agus nan leubail a lorg. Glèidhear comaichean, seangain agus briseadh-loidhne taobh a-staigh chomharran-aghaidh; faodaidh brèididhean a bhith ann an luachan nam feartan. Thèid an stoidhle fhathast a dhearbhadh fa leth le `style.js`.
- Bidh `rank.js` a' trèigsinn nam puingean le stac follaiseach, agus cha toir e air falbh ach lùban-filleadh no lùban dùblach nuair a thèid ìrean a obrachadh a-mach. Bidh `route.js` a' comharrachadh portan a rèir nan loidhnichean-cheangail tùsail; chan tèid lùban a shamplachadh ach ma tha leubail air na loidhnichean-cheangail san dealbh.
- Às dèidh sintacs no rèiteachadh atharrachadh, ruith `bun test test/mermaid.test.js test/dist.test.js` gus structar an dealbh, na co-chomharran agus meud a thèid a thoirt a-steach a rèir feum a sgrùdadh. Cleachd taisbeanadh na duilleige gus branndan, lùban-fèin agus buidhnean ath-sgrùdadh.

## Dathan

Tha a' bhuidheann as motha agus leubailean nan loidhnichean follaiseach; tha fo-bhudhnean ann an liath aotrom, agus tha cùl-raon geal aig na nòdan. Brisidh na loidhnichean aig a' bhòrd timcheoll nan leubailean gus nach tèid iad tarsainn air teacsa. Cha tèid sgàil a chleachdadh mar bhun-roghainn.

- Tha `--mmd-border` a' smachdachadh a' bhòrd airson buidhnean agus nòdan a h-uile.
- Tha `--mmd-accent` a' smachdachadh a' chloinne ghearr anns an tiotal, an loidhne thiugh agus a leubail aice; mar bhun-roghainn, cleachdaidh e prìomh dhath an làraich `--c-main`. Tha `--mmd-line` a' smachdachadh loidhnichean àbhaisteach.
- Tha `--mmd-fg` agus `--mmd-sub` a' smachdachadh teacsa prìomh agus teacsa mìneachaidh fa leth. Cleachdaidh leubailean nan loidhnichean cruth leth-thiugh; bidh a' bhòrd agus an teacsa den aon dhath, agus rèiteachar tiughad na loidhne a rèir tiughad na bràth an teacsa. Cleachdaidh leubailean loidhnichean tiugh an prìomh dhath, agus leubailean àbhaisteach dath an teacsa mìneachaidh.
- Tha `--mmd-group` a' smachdachadh dath cùl-raon nam fo-bhudhnean, agus `--mmd-card` a' smachdachadh dath cùl-raon nan nòdan. Faodaidh `--mmd-node` dath cùl-raon nan nòdan a chur an àite.
- Tha dath nód air a shònrachadh le `style` no `classDef` san diagram a thaghas os cionn na stoidhle bhun-roghainneach.
