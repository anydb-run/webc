# Teacsa 3D iomadh-chànanach

Bidh teacsa eadar-theangailte is comharran a' stròcadh aig an àm as a h-àiche, chuirear loidhnichean trasnach air an sràc-bunaidh an toiseach, thogaidh sgeamaichean nas ìsle is cnàimh-dhubhasg nas àirde an sràc-uachdair, an uair sin chuirear cromaidh sholadaich bho bhonn gu mullach. Nuair a thathar gan cur an cothrom, leughaidh an sràc-bunaidh a-mach, chan nochdar loidhnichean trasnach ach a-staigh stròcan an sràic-bunaidh, is fuirich spàs fa leth trasmeudach. Bidh am brabhsair a' làimhseachadh nan fontan, nan ligaturean, is briseadh loidhne, agus cuingichear àirde an togail air teacsa iomadh-loidhne stèidhichte air rinn a mhullach nan glif fìor.

Ri taobh an [chlàir-fhaclain 3D](../../../Word3d/i18n/zh/README.md), cuir `.Brief` teacsa-a-mhàin is tha sin gu leòr. Nuair a thathar ga chleachdadh gu neo-eisimeileach, bidh an t-ostair a' toirt seachad an t-uidheam, [paraidimhean an chàir-fhacail](../../../wgpu/draft/letter.js) is cearcall frèam.

```js
const [draw, dispose, hide, connect] = await Text3d(device, brief, pose)
connect(wake)
draw(progress, true)
```

- Sgrìobh na trì dathan-gràdaidh an uachdair is dath nan balla-taobh air `pose` mus tòich an t-òrdugh. Ùraich na paramadairean gach framh agus gairm `draw(progress, force)`; bheir prògram a' sgrìobhaidh luach eadar 0 is 1. Bidh atharrachaidhean ann an meud, uachdar is eagar a' fàsgadh an t-ost air a dhealbhadh-a-rìghe.
- An dèidh don chuibhe a chur bheir i sealbh air an nòd-teacsa tùsail, gun a bhith a' cur sreath-dheug de theacsa ris. Gairm `hide()` nuair nach eil an t-ost a' seall no nuair a tha bheagan-dhàimh a' lùghdachadh, agus gairm `dispose()` nuair a thèid a thogail far àite. Leanaidh teacsa-falamh, susbaint nan ioma-nòd is àiteachan far nach urrainn chuibe a chruthachadh an dealbhachadh tùsail.
- [Stròcan Sìneach](../../js/han.js) a' smachd a chur air òrdugh nochdaidh a-mhàin. Bheir gach paidhir àireamhan-sia-deach an earrann is an inghear gu òrduigh, agus bheir earrantas an stròc-fasg. Leanaidh caractaran gun chumadh an t-òrdugh-lèinte air feadh nan cruth-litir, agus fanaidh sgrìobhadh-cuingichte is comharran-cuingealaichte a' cumail dealbhachadh slàn-lìn.
