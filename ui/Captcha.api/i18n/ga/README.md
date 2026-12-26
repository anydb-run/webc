---
publish: false
---

# Comhéadan dhénártha d'fhoirm deimhnithe eitilte

Rith `bun run captcha` i bhfearrthús WebC chun an tseirbhís Bun áitiúil a thosú. Úsáideann an léirithe agus an tseirbhéire an comhad Wasm céanna.

```js
const [mount, open] = captcha('/captcha')
const drop = mount(dom, onDone)
```

- Cuirtear POST chuig `/captcha` chun ceist a tharraingt. Is iad comhpháirí an fhreagra, in ord: 16 bhéalún ábhair cheiste, 2 bhéalún fad an SVG, an SVG féin, agus 4333 mbéalún sonraí cluiche. Comhdhéanta de 8 mbéalún síol ghluaiseachta, 5 mbéalún treo tosaigh agus 4320 mbéalún sonraí gáinte pháirtí. Tá 288 páirtí ag gach lárán, agus léiríonn trí bhéalún ar gach páirtí suíomh trí-thoiseach agus lonrachas. Athchluaíonn an freastalaí cruaise, buaicontíneacha agus léimthe bunaithe ar an síol a stóráiltear leis an gcéim; ní gá don gcliant suíomhanna ná imeachtaí ionchlóra a sheoladh.
- Seolann an seiceáil an ábhar cheiste, 2 bhéalún oibreoid, 4 bhéalún tuairiscíteora cosáin, oibríochtaí fráma ar fhfráma agus an cosán chuig `/captcha/verify`. 20 céim in aghaidh an tsoicind, go bhfad 500 céim agus 63 phointe cosáin. 22 bhéalún ceanntáisc, oibríochtaí agus cosán, go bhfad 837 mbéalún sa phacáiste ar fad. Seolann an gcliant corp ceiste iarbhrit neamhchomhbhrúite, agus ní mór go mbeadh `Content-Length` ann. Léiríonn an bit is mó ar gach oibríocht tine, agus na 7 mbit eile suíomh an sleáin.
- Is beag-iarbhrit iad na slánuimhreacha iolairbhéalún, agus is é `application/octet-stream` an cineál teachtaireachta. Comhbhrúnnar an freagra nuair a tacaítear le gzip. Cuirtear 204 ar ais nuair a dhéanann an seiceáil, agus 422 nuair nach ndéanann. Níl comhroinn freagra ag an dá cheann. Ní aththarraingíonn an gcliant ceist ach tar éis athiontaíocht a bhrú. Seiceáiltear gach céim uair amháin.
- Socraíonn freastalaí Bun `maxRequestBodySize` go 837. Cúllaíonn an bealach seiceála ceisteanna gan fad (411), ceisteanna rómhór (413) agus ceisteanna a bhfuil codú comhinn acu (415). Seiceáillean an Wasm líon na gcéimeanna, an t-am a chaitear agus fad iomlán sula n-athchluaítear.
- Trí chúlghairm roghnach `onTrace`, féadann an tseirbhéire `{ id, commands, trace, passed }` a léamh. Coimeádann an léirithe an ticéad laistigh den phróiseas; níl aon cheangal aige le seisiún gnó.
