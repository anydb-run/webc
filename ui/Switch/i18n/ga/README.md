# Athraigh socraíocht amháin

Is féidir é a athrú trí an téacs nó an t-aisc a chliceáil, nó trí fhócas a chur air agus Spásbharra a bhrú. Úsáideann an t-aisc seiceáibhchearnóg dhúchasach agus tacaíonn sé le foirm a chur isteach, le hathshocrú agus le húsáid méarchláir.

```js
const [input, init, unmount] = Switch(dom, true, showAvatar)
init('Avatar ann cheana')
```

- Tá `Switch(dom, checked, onChange)` múchta go réamhshocraithe. Nuair a athraíonn an t-úsáideoir é, glactar leis an `onChange(checked)` roghnach agus cuirtear luach booleach isteach ann.
- Socraíonn `init(text)` an lipéad infheicthe agus ainm an léaráin scáileáin. Is féidir é a ghlao arís nuair a athraítear teanga, agus coinneofar staid an aisc.
- Úsáid `input.checked` chun an staid a léamh nó a shocrú. Ní spreagann socrú sa chód an glao ar ais. Socraigh `input.disabled = true` chun an t-aisc a dhíchumasú go sealadach.
- Glaoigh ar `unmount()` chun an nod agus na éisteachtaí eachtraí a bhaint.
