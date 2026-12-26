# Ceangal dà-thaobhach eadar stòradh ionadail agus staid na duilleige

Anns a' bhrobhsair, ceangail sreath le ainm a' phutain. Cleachd a-rithist [store](https://webc.site/zh/ui/store) airson localStorage a leughadh agus a sgrìobhadh, [rx](https://webc.site/zh/ui/rx) airson eisimpleirean air an aon dhuilleig a cho-òrdanachadh, agus [dom](https://webc.site/zh/ui/dom) airson èisteachd ri storage a cho-roinn thar tabaichean.

```js
const [save, unbind] = storeBind('draft:title', (value) => {
  input.value = value
})
const off = $on(input, 'input', () => save(input.value))
const unmount = $un([unbind, off])
```

- `storeBind(key, apply)` gabhaidh ainm iuchair neo-fhalamh agus gnìomh ùrachaidh. Nuair a thèid a cheangal airson a' chiad uair, thèid `apply(value)` a ghairm sa bhad. Mura h-eil clàr ann no mura h-eil an stòr ri fhaighinn, thèid sreath fhalamh a thoirt a-steach.
- `save(value)` sgrìobhaidh sreath agus cuiridh fios chun nan ceanglaichean eile leis an ainm aon, ach cha sgrìobh e air ais chun an neach-tòiseachaidh. Cha tèid fios a chur ma tha an luach mar an ceudna. Nuair a thèid clàr atharrachadh no a ghlanadh thar tabaichean, thèid an iuchair sin a leughadh a-rithist.
- Cleachd ainmean iuchair eadar-dhealaichte airson diofar fheartan. Fiù's nuair nach eil an stòr ri fhaighinn, faodar na h-eisimpleirean a chaidh a chur air an duilleig làithreach fhathast a cho-òrdanachadh.
- `unbind()` brisidh am ceangal agus cuiridh e stad air a' ghnìomh sgrìobhaidh a chaidh a thoirt air ais an turas seo. Faodar a ghairm iomadh turas.
