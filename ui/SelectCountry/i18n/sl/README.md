# Iskalno polje za izbiro države ali regije

Razširite seznam in izberite neposredno ali vnesite naziv v trenutnem jeziku, angleški naziv, dvomestno kodo regije ali telefonsko območno številko za filtriranje. Za potrditev uporabite puščične tipke in tipko Enter, za preklic pa Esc. Vnosno polje prikazuje lokalizirani naziv, povratni klic pa vrača stabilno dvomestno kodo regije.

```js
const country = SelectCountry(form)
```

```js
const country = SelectCountry(form, onChange, 'CA')
country.setVal('JP')
```

- `SelectCountry(dom, onChange?, value?)` privzeto ugotači začetno regijo na podlagi jezika trenutnega vmesnika. Ob preklopu jezika ohrani možnosti in iskalno besedilo, ki se trenutno vnaša.
- `input` je nativno vnosno polje. `getVal()` vrne potrjeno kodo regije. `isEditing()` kaže, ali poteka iskanje.
- `setVal(code, notify = false)` posodobi izbiro, privzeto ne sproži povratnega klica. `unmount()` počisti vozlišče, poslušalnike in naročnino na jezik.
- Selektor ponovno uporablja tipkovniško interakcijo in navidezen drsnik iz [SelectSearch](https://webc.site/zh/ui/SelectSearch). Z [InputPhone](https://webc.site/zh/ui/InputPhone) si deli podatke [country](https://webc.site/zh/ui/country). Vsaka regija se prikaže le enkrat; različne regije z isto območno številko je mogoče izbirati posamično.
