# I-convert ang Mermaid flowchart sa SVG

Sa demo area, lumipat sa cache branch, fail retry, at service group. Mag-edit ng source code para makapag-preview. Bawat halimbawa ay hiwalay na nagpapanatili ng mga pagbabago; ang pag-click sa 「Ibalik ang Halimbawa」 ay nagre-reset lamang ng kasalukuyang halimbawa.

Maaaring direktang i-generate ang flowchart sa browser at sa server nang hindi kailangang i-access ang mga elemento ng page. Ilo-load ng Markdown component na `Md` ang renderer kapag nakatagpo nito ang isang `mermaid` code block.

```js
const svg = mermaid(`flowchart TD
  subgraph api["Access Layer"]
    direction LR
    A["Gateway<br>9000"] --> B["Service"]
  end
  B ==>|Write| C[("Storage")]`)
```

- Agad na ibinabalik ng `mermaid(src)` ang SVG string. Kung hindi suportado ang uri ng chart o walang node, ibabalik nito ang isang empty string, at pananatilihin ng `Md` ang orihinal na code block.
- Ang `isFlowchart(src)` ay sinusuri lang kung may deklarasyong `flowchart` o `graph`. Kapag hiwalay itong ini-import, hindi nito ilo-load ang layout at drawing code.
- Kung kailangang basahin ang mga coordinate ng node, tawagin nang sunud-sunod ang `parseFlow(src)`, `layoutGraph(parsed)`, at `renderSvg(layout)`. Kapag nabigo ang parsing, magbabalik ang `parseFlow` ng `null`.

## Layout

- Sinusuportahan ang `TD`, `TB`, `BT`, `LR`, at `RL`. Para sa mga nested group, maaaring tukuyin nang hiwalay ang direksyon gamit ang `direction`.
- Nakalagay ang pamagat ng group sa itaas ng border, at ang maikling linya sa kaliwa ay nakahanay sa border. Ang mga linyang tumatawid sa mga layer ay dumadaan sa labas ng gitnang layer. Sa mga narrow screen, maaaring mag-scroll nang pahalang sa loob ng diagram ng `Md`.
- Maaaring maiwasan ang space sa magkabilang gilid ng linya, hal. `A-->B`. Gamitin ang `A & B --> C` para pagsamahin ang mga branch, at `A -.->|pag-uling| A` para gumuhit ng self-loop.
- Maaaring gumamit ang node ng `<br>`, `\n`, o newline sa loob ng quotes para mag-break ng linya. Ang unang linya ang pangalan; ang mga sumunod na linya ay mas maliit na font para sa paliwanag.
- Sinusuportahan ang mga node na parihaba, rounded rectangle, capsule, cylinder, diamond, bilog, at sub-process, pati na rin ang solid, dashed, bold, at two-way na mga arrow.

Maaari ring isulat ang node bilang `A@{ shape: cyl, label: "数据库" }`. Ang mga shape na hindi sinusuportahan ay ipinapakita bilang rectangle ang label. Ang mga linya ay maaaring may bilang; hanggang ngayon, hindi pa nasisasagawa ang animation at custom curve.

## Pagpapalawak at Pagpapatunay

- Kapag nagdadagdag ng node syntax, i-register ang start/end symbols at pangalan ng shape sa shape table sa `node.js`. Ang mahabang start symbol ay inilalagay bago ang maikling start symbol; hal., mas muna ang `[[` bago ang `[`.
- Ang `scan.js` ang nangangasiwa sa pagtukoy ng mga boundary ng statement, attribute, at label. Ang mga comma, semicolon, at newline sa loob ng quotes ay pinanatili; ang mga parenthesis sa attribute value ay maaaring naka-nest. Ang style ay napatutunang hiwalay pa rin ng `style.js`.
- Ang `rank.js` ay gumagamit ng explicit stack para mag-traverse ng mga node; alisin ang back edges at duplicate edges lamang kapag nagku-kalkula ng level. Ang `route.js` ay nag-aassign ng port base sa orihinal na linya; kung may connection label sa graph, doon lamang masasample ang curve.
- Pagkatapos mag-modify ng syntax o layout, patawagin ang `bun test test/mermaid.test.js test/dist.test.js` para i-check ang graph structure, coordinates, at laki ng on-demand import. Gamitin ang page demo para suriin ang mga branch, self-loop, at group.

## Mga Kulay

Transparent ang pinakalabas na group at ang mga label ng linya; light gray ang mga nested group, at puti ang background ng mga node. Napuputol ang mga linya sa border ng label para hindi dumaan sa teksto. Hindi gumagamit ng anino sa default.

- Ang `--mmd-border` ang siyang kumokontrol sa border ng mga group at node.
- Ang `--mmd-accent` ang kumokontrol sa maikling linya ng pamagat, sa bold na linya, at sa label nito; sa default, ginagamit nito ang pangunahing kulay ng site na `--c-main`. Ang `--mmd-line` naman ang kumokontrol sa mga ordinaryong linya.
- Ang `--mmd-fg` at `--mmd-sub` ang kumokontrol sa pangunahing teksto at sa deskriptibong teksto, ayon sa pagkakasunod-sunod. Gumagamit ng semi-bold ang mga label ng linya, at pareho ang kulay ng border at teksto. Itinatakda ang lapad ng linya batay sa kapal ng stroke ng teksto: pangunahing kulay ang ginagamit para sa mga label ng bold na linya, habang kulay ng deskriptibong teksto naman ang para sa mga ordinaryong label.
- Ang `--mmd-group` ang kumokontrol sa background color ng mga nested group, habang ang `--mmd-card` ang kumokontrol sa background color ng mga node. Maaaring i-overwrite ng `--mmd-node` ang background color ng node.
- Ang kulay ng node na tinukoy sa diagram gamit ang `style` o `classDef` ay mas may prayoridad kaysa sa default na style.
