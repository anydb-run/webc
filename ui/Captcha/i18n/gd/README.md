# Captcha Sgèil Nebula

Seo am dheatèamaid bheò oran air a' chairt bhonn gheal, slaod an seòladaiche fo bhun gus an visada air an UFO aig a bheil an aon phàtran, agus cum am putan dìog air. Ma bhuaileas tu an aon UFO gu seasmhach fad 300 milicheun-dìog, caillear slat-slàinte aon. Nuair a sgaoileas tu, nuair a ghluaiseas tu air falbh no nuair a thaghaidh tu targaid eile, bidh a' phàirt a dh'fhalbh den slat-slàinte a' tilleadh. Air an dara caolachadh slàinte, taghaidh an UFO aon de na ceithir eile gu tur air thuaiream gus suidhe a mhalairt. Lean an oir shoilleir gus an visada air a' phàtran tùsail, agus nuair a thathas a' caill na ceithir slatan, maill an UFO. 25 diog gach geama. Bidh a' chunntas-siubhail a' dol bho uaine gu buidhe, agus anns na 5 diogan mu dheireadh bidh e dearg le flash beag. Ma bhrusa tu an targaid cheàrr, ma fhaillighear an dearbhadh no ma thuit an ùine, seallaidh a' chairt bhonn gheal "Dearbhadh air fhaillighe." Cliog air "Cliog an seo airson geama eile" gus càis ùr a thogail.

- Air an sgrìn-bheantach, ghabhaidh tu dà mheur a chleachdadh aig an aon àm gus visada is dìog a dhèanamh. Air an deasg, slaod an seòladaiche leis an luch, agus cum F no am putan dìog airson dìog a dhèanamh.
- Ma thèid feitheamh air càis, dèanta an dheatèamaid no cùmhnant nas fhaide na 8 diogan, cuiridh e stad air an obair làithreach. Chan eil ach a bhith a' cliogadh air "Feuch a-rithist" a thogail càis ùr. Chan eil obair a chaidh a chur a-mach a cur a-mach a-rithist gu fèin-ghnàth.
- Nuair a thèid fòcas a chall, cuiridh e stad air sanmplachd agus dealbhadh. Nuair a tha an uinneag a' feitheamh air a bhith air a chur an gnìomh, seallaidh am putan tòiseachaidh. An dèidh fòcas a chur air a-rithist, leanaidh e gu fèin-ghnàth. Bidh an cunntas-siubhail a' leantainn. Ma dh'fhalbh an ùine mu thràth, bidh thu fhathast air an duilleag-risigidh nuair a thèid thu air ais don duilleag.
- Comharra oran a' sealltainn a' dhheatèamaid SVG dà-ghluaiseach. Tha pàtrain pàrtaighean trì-ghluaiseach anns an UFO a' toiseachadh bho cheàrn air thuaiream agus a' dol timcheall an axis inghearach gu lùib iomlan, a' sealltainn gu cearcallach. Bidh a' gheama air a dhealbhadh tro [Captcha3d](../Captcha3d), agus nuair a dh'atharraicheas tu an cànas, cumaidh e an t-àireamh làithreach, suidhe an visada agus an leabhar-latha.

## Ceanglachd

```js
const [mount, open] = init(load, submit)
const unmount = mount(dom, onDone)
const passed = await open(signal)
```

- `load(signal)` a' tilleadh `[id, hint, field]`. Tha ID na cheist 16 bhiot, an siostam na SVG Blob, agus dàta a' gheama na Uint8Array.
- Tha `submit(id, commands, trace, signal)` a' tilleadh `[PASS]` no `[RETRY]`. Chan eil càis ùr air an fhreagairt a fhaillig. Tha lomadh lìonraidh air a chur a-mach gu dìreach.
- `commands` aon bhiot gach 50 milliseud. Tha an slighe `[seòrsa-inbheadh, ùine-ms, puingean-samplaidh]`, gach puing a' toirt a-steach ms bhon chur, co-chomharran-x/y coimeasach ris a' chànais agus comharra sgàin. Chan ann ach fad a' cheist a' bheil buill-bhùird na duilleige a' nochdadh, agus chan eil barrachd na 63 puing. Ma chan fhaighear tachartas gluasaid, tha na puingean a' dol à bith.
- Cleachd `unmount()` gus na clauslaichean, na h-anamachdan, seòlaidh an siostam agus iarrtasan neo-chrìochnaichte a ghlanadh. Ma dhùnas tu an uinneag, tillearas `false`; ma thrasgoid e, tillearas `true`.

Tha an taisbeanadh ionadail a' gairm Wasm ann an Worker, freagarrach airson eòlas fhaighinn air a' gheama. Cleachd [Captcha.api](../Captcha.api) airson dearbhadh air an taobh-fhrith.
