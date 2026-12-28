# Comhpháirt leideanna bolgán snámhach éadrom le stíl ghloine

Is féidir an builgean fógra a chur os cionn, faoi, ar chlé nó ar dheis den eilimint spreagtha. Taispeántar é nuair a bhíonn an luch os a chionn nó nuair a bhíonn fócas méarchláir air; cliceáil leis an luch agus bain amach chun é a chur i bhfolach. Nuair is gá an builgean a choinneáil le feiceáil nó chun idirghníomhú leis an ábhar, glaonnaigh `setOpen(true)`; nuair a bhíonn tú déanta, glaonnaigh `setOpen(false)` chun an pipecáil a bhaint.

## Príomhphointí comhtháthaithe

Teastaíonn dhá fheidhm renderáilte, ceann amháin chun an limistéar spreagtha a chruthú agus an ceann eile chun ábhar an bhuilgein a chruthú. Is féidir leis an dá fheidhm feidhm glantacháin a thabhairt ar ais. Nuair a rialaítear go láimh, úsáid `setOpen(true, cls)` chun é a oscailt agus stíleanna stádais a chur leis, `setOpen(false)` chun é a dhúnadh, agus `unmount()` chun an dá limistéar a scaoileadh.

## Sampla úsáide

```js
const [setOpen, unmount] = Pop(
  container,
  (trig) => $txt(trig, 'Hover me'),
  (tip) => $txt(tip, 'Tooltip content'),
  'top'
)
```

## Paraiméadair agus luachanna ar ais

- `dom`: nód óstach don cheangal
- `triggerRender(trig)`: ceanglaíonn sé ábhar an limistéir spreagtha agus is féidir leis feidhm ghlantacháin a thabhairt ar ais
- `popRender(tip)`: ceanglaíonn sé ábhar an bholgáin agus is féidir leis feidhm ghlantacháin a thabhairt ar ais
- `pos`: an treo a bpléascann amach; tacaíonn sé le `'top'`, `'bottom'`, `'left'`, `'right'`, agus is é `'top'` an réamhshocrú. Nuair a úsáidtear `'start'` nó `'end'`, athraíonn an builgean a thaobh go huathoibríoch de réir treo scríbhneoireachta an leathanaigh.
- `cls`: ainm aicme breise a chuirtear leis an nód fréimhe
- Filleann sé `[setOpen, unmount]`: úsáidtear `setOpen(open, extra_cls)` chun an comhla a rialú agus chun aicme stáit bhreise a chur leis (m.sh. `'Done'`), agus úsáidtear `unmount()` chun díshuiteáil agus glanadh a dhéanamh
