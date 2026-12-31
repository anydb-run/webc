# Neno la Lugha Nyingi la 3D

Tafsiri na alama ya herufu zinachipata mstari kwa pamoja: kwanza, weka mistari ya mteremko kwenye nakala ya msingi; kisha, pandisha mbofya fupi na khung la juu lenye upu; kisha, kasha rangi imara kutoka chini hadi juu. Wakati wa kuzindia, nakala ya msingi hutoweka, mistari ya mteremko huonekana tu ndani ya mstari wa nakala, na shimo la herufu linabaki wazi. Kivinjari linaushika fonti, kuunganisha herufu, na kubadilisha mstari; maandishi ya mistari mingi huzungumza kimo cha kupandishwa kulingana na ukingo wa juu halisi wa umbo la herufu.

Panda faili la `.Brief` lenye maandishi pekee karibu na [alama ya maandishi ya 3D](../../../Word3d/i18n/zh/README.md); hiyo ndipo inatosha. Ikijitumika peke yake, mpanda hutaa kifaa, [vigezo vya alama](../../../wgpu/draft/letter.js) na mzunguko wa fremi.

```js
const [draw, dispose, hide, connect] = await Text3d(device, brief, pose)
connect(wake)
draw(progress, true)
```

- Kabla ya kuanzisha, andika rangi tatu za gradient ya uso na rangi ya ukuta wa pembe kwenye `pose`. Kila fremu sasisha vigezo na itaite `draw(progress, force)`, maendeleo ya kuandika yako kati ya 0 na 1. Mabadiliko ya ukubwa, herufi na tafsiri yataitisha nyumbani kufanya mpangilio upya.
- Wakati kisanduku kimekamilika, kinachukua nodi ya maandishi ya awali, hakuna haja ya kuweka tabaka la pili la maandishi. Nyumbani inaporototoka au inapopunguza athari za kimwendo itaite `hide()`, wakati wa kusha itaite `dispose()`. Maandishi ya tupu, maudhui ya nodi nyingi na mazingira ambayo kisanduku haiwezi kuundwa yanakaa na mpangilio wa awali.
- [Mstari wa Kiashema](../../js/han.js) unahudumia mara tu utaratibu wa kuonekana. Kila jozi ya namba za mifumo ya kanda inawakilisha nyuzi za asili na urefu kwa mpangilio, nafasi inawakilisha kupanda kalamu. Herufi zisizopanga zinawazi kwa mpangilio wa kusoma kurudi na umbo la herufi, uunganisho na alama za kuunganisha zinabaki na mpangilio wa mstari mzima.
