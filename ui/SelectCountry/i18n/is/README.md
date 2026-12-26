# Leitbarur reitur til að velja land eða svæði

Opnaðu listann og veldu beint, eða sláðu inn nafn á núverandi tungumáli, enskt nafn, tveggja stafa svæðiskóða eða símakóða til að sía. Notaðu örvarlyklana og Enter til að staðfesta og Esc til að hætta. Inntaksreiturinn sýnir staðbundið nafn og afturkallið skilar stöðugum tveggja stafa svæðiskóða.

```js
const country = SelectCountry(form)
```

```js
const country = SelectCountry(form, onChange, 'CA')
country.setVal('JP')
```

- `SelectCountry(dom, onChange?, value?)` áætla sjálfgefið upphafsvæði út frá tungumáli viðmótsins. Þegar tungumáli er skipt er valið og leitarorð sem verið er að slá inn varðveitt.
- `input` er innbygður inntaksreitur. `getVal()` skilar staðfestum svæðiskóða. `isEditing()` segir til um hvort leitað sé.
- `setVal(code, notify = false)` uppfærir valið án þess að kalla afturkall sjálfgefið. `unmount()` hreinsar hnútinn, hlustanirnar og tungumálsáskriftina.
- Valkosturinn endurnýtir lyklaborðsvirkni og sýndarskrun úr [SelectSearch](https://webc.site/zh/ui/SelectSearch). Hann deilir [country](https://webc.site/zh/ui/country) gögnum með [InputPhone](https://webc.site/zh/ui/InputPhone). Hvert svæði birtist aðeins einu sinni; svæði sem deila sama símakóða má velja hverju fyrir sig.
