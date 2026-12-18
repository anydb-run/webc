# Comhpháirt leideanna bolgán snámhach éadrom le stíl ghloine

Ceanglaítear leideanna bolgán snámhacha sa cheithre threo—suas, síos, ar chlé agus ar dheis—timpeall na heiliminte spreagtha; taispeántar go réidh iad nuair a chuirtear an luch orthu, nuair a fhócaistear iad nó nuair a ghníomhachtaítear go rialaithe iad.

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
- `pos`: treo an phreabtha; tacaíonn sé le `'top'`, `'bottom'`, `'left'`, `'right'`, agus is é `'top'` an réamhshocrú
- `cls`: ainm aicme breise a chuirtear leis an nód fréimhe
- Filleann sé `[setOpen, unmount]`: úsáidtear `setOpen(open, extra_cls)` chun an comhla a rialú agus chun aicme stáit bhreise a chur leis (m.sh. `'Done'`), agus úsáidtear `unmount()` chun díshuiteáil agus glanadh a dhéanamh
