# Skakel ’n instelling om

Klik op die teks, die skakelaar of fokus dit en druk dan Spasiertoets om dit om te skakel. Die skakelaar gebruik ’n ingeboude merkteken en ondersteun formulierindiening, herstel en sleutelbordbediening.

```js
const [input, init, unmount] = Switch(dom, true, showAvatar)
init('Bestaande profielfoto')
```

- `Switch(dom, checked, onChange)` is verstek af. Wanneer die gebruiker dit omskakel, word die opsionele `onChange(checked)` aangeroep met ’n booleaanse waarde.
- `init(text)` stel die sigbare etiket en die skermlesernaam in. Dit kan weer aangeroep word wanneer die taal verander word, terwyl die skakelaar se status onveranderd bly.
- Gebruik `input.checked` om die status te lees of in te stel. Toekenning deur kode aktiveer nie die terugroep nie. Stel `input.disabled = true` om die skakelaar tydelik af te skakel.
- Roep `unmount()` aan om die nodus en gebeurtenisluisteraars te verwyder.
