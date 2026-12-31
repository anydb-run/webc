# Kubadilisha Mchoro wa Mtiririko wa Mermaid kuwa SVG

Katika eneo la onyesho, badilisha tawi la kumbukumbu, kurudia baada ya kushindwa na vikundi vya huduma; hariri msimbo chanzo ili kuangalia mapema. Kila mfano huhifadhi mabadiliko yake pekee; kubofya «Rudisha mfano» hurekebisha tu mfano wa sasa.

Kivinjari na seva vinaweza kuzalisha mchoro wa mtiririko moja kwa moja, bila kufikia vipengele vya ukurasa. Vipengele vya Markdown `Md` hupakia kifaa cha uchoreo tu kinapokutana na blok ya msimbo ya `mermaid`.

```js
const svg = mermaid(`flowchart TD
  subgraph api["Tabaka la Uingizaji"]
    direction LR
    A["Gateway<br>9000"] --> B["Huduma"]
  end
  B ==>|kuandika| C[("Hifadhi")]`)
```

- `mermaid(src)` hurudisha mfululizo wa SVG kwa njia ya sync. Ikiwa aina ya mchoro haiendani au hakuna nodi, hurudisha mfululizo mtupu; `Md` hudumisha blok ya msimbo ya awali.
- `isFlowchart(src)` huchunguza tu taarifa ya `flowchart` au `graph`; inapozungushwa peke yake, hupakii msimbo wa mpangilio na uchoreo.
- Ikiwa unahitaji kusoma mawiano ya nodi, unaweza kuita `parseFlow(src)`, `layoutGraph(parsed)` na `renderSvg(layout)` kwa mpangilio. Ikiwa uchanganuzi umeshindwa, `parseFlow` hurudisha `null`.

## Mpangilio

- Hutambuli `TD`, `TB`, `BT`, `LR` na `RL`. Makundi yaliyofungamana yanaweza kutumia `direction` kuaibiri mwelekeo tofauti.
- Kichwa cha kundi huwa juu ya ukingo, na mstari mfupi wa kushoto huwa sambamba na ukingo. Viungo vinavyovuka tabaka hutoka nje ya tabaka la kati. Kwenye skrini nyembamba, unaweza kuruka kwa mlalo ndani ya picha ya `Md`.
- Pande zote mbili za kiunganishi unaweza kuacha nafasi, kama `A-->B`. Tumia `A & B --> C` kuunganisha matawi, na `A -.->|kurudia| A` kuchora pete ya kujirejea.
- Nodi inaweza kutenganishwa kwa mistari kwa kutumia `<br>`, `\n` au alama za mstari mpya yaliyomo ndani ya tishu. Mstari wa kwanza unaonyesha jina; mistari inayofuata inaonyesha maelezo kwa herufi ndogo.
- Hutambuli mstatili, mstatili wenye pembe zilizopinda, kapsuli, silinda, almasi, duara na nodi za mchakato mdogo, pamoja na mistari thabiti, iliyokatika, nene na mishale ya pande mbili.

Nodi pia inaweza kuandikwa kama `A@{ shape: cyl, label: "数据库" }`. Maumbo yasiyotumika huonyeshwa kama mistatili yenye lebo. Viunganishi vinaweza kubeba nambari; kwa sasa haichanganui uhuishaji wala mikunjo iliyobinafsishwa.

## Upanuzi na Uthibitishaji

- Unapoongeza muundo wa nodi, isajili alama za mwanzo na mwisho pamoja na majina ya maumbo kwenye jedwali la maumbo la `node.js`. Alama ndefu za mwanzo ziweke kabla ya alama fupi; kwa mfano, kwanza angalia `[[` kisha `[`.
- `scan.js` ndiyo inayotambua mipaka ya sentensi, sifa na lebo. Koma, alama ya ncha na mstari mpya yaliyomo ndani ya tishu huhifadhiwa; mabano katika thamani za sifa yanaweza kuwekwa ndani ya mengine. Mtindo bado unahakikiwa kando na `style.js`.
- `rank.js` hutumia msururu dhahiri kutembelea nodi, na huondoa tu viungo vya kurudi na vya kujirudia wakati wa kukokotoa viwango. `route.js` hugawanya bandari kwa mujibu wa viunganishi vya awali; mikunjo huchukuliwa sampuli tu ikiwa kuna lebo kwenye viunganishi kwenye mchoro.
- Baada ya kubadilisha muundo au mpangilio, izindua `bun test test/mermaid.test.js test/dist.test.js` ili kukagua muundo wa mchoro, viwianishi na ukubwa wa sehemu zinazolewa kadiri inavyohitajika. Tumia onyesho la ukurasa kuthibitisha tena matawi, pete za kujirejea na vikundi.

## Rangi

Kundi la nje kabisa na lebo za viungo huwa na uvazi, makundi yaliyofungamana huwa kijivu hafifu, na nodi huwa na mandharinyuma meupe. Viungo hukatika kwenye ukingo wa lebo ili kuondoa kupita juu ya maandishi. Kwa sifa, sivuli hutumika.

- `--mmd-border` hudhibiti kwa pamoja ukingo wa makundi na nodi.
- `--mmd-accent` hudhibiti mistari fupi na mikubwa ya kichwa pamoja na lebo zake, ikitumia kwa utupu rangi kuu ya tovuti `--c-main`. `--mmd-line` hudhibiti mistari ya kawaida ya kiungio.
- `--mmd-fg` na `--mmd-sub` hudhibiti maandishi makuu na maandishi ya maelezo mtawalia. Lebo za mistari ya kiungio hutumia herufi nusu-nene; fremu na maandishi ni ya rangi moja, upana wa mstari huwekwa kulingana na unene wa mabao ya maandishi; lebo za mistari mikubwa hutumia rangi kuu, lebo za kawaida hutumia rangi ya maandishi ya maelezo.
- `--mmd-group` hudhibiti rangi ya mandhari ya makundi yaliyoandamishwa, `--mmd-card` hudhibiti rangi ya mandhari ya vifundo. `--mmd-node` inaweza kuziba rangi ya mandhari ya vifundo.
- Katika chati, rangi za vifundo zilizobainishwa kwa `style` au `classDef` zina kipaumbele juu ya mitindo ya chaguo-msingi.
