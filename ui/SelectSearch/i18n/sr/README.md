# Padajući izbornik za jednonambirni izbor koji podržava pretragu po nazivu, kratkom kodu i nadimku

Unesite ključnu reč da biste filtrirali opcije, zatim koristite strelice i Enter za potvrdu ili odaberite opciju mišem ili dodirom. Esc poništava uređivanje i vraća prethodno izabranu opciju. Napustite li polje za unos, sadržaj koji tačno odgovara automatski se potvrđuje. Plutajući panel koristi [dropPanel](https://webc.site/zh/ui/dropPanel) za pozicioniranje, a dugačke liste koriste virtualnu traku za skrolovanje iz [Scroll](https://webc.site/zh/ui/Scroll); visina se nakon filtriranja prilagođava sadržaju.

```js
const city = SelectSearch(form)
city.init('Grad', [['tokyo', 'Tokio'], ['paris', 'Pariz']])
```

```js
const airport = SelectSearch(form, onChange, form)
airport.init('Aerodrom', [
  ['pudong', 'Šanhaj Pudong', 'PVG', ['Shanghai', 'Pudong']],
  ['haneda', 'Tokio Haneda', 'HND', ['Tokyo', 'Haneda']]
], 'haneda')
```

- `SelectSearch(dom, onChange?, anchor?)` монтира се унутар `dom`. Када корисник потврди нову опцију, позива се `onChange(value)`. Падајући мени подразумевано има исту ширину као поље за унос; као референтни елемент за поравнање може се прослити и комбиновани ред форме.
- `init(label, item_li, value?)` ажурира натпис и опције на месту. Свака ставка има облик `[јединствена вредност, назив, кратки код?, листа алијаса?]`; сва поља су стрингови, а листа алијаса је низ стрингова. Назив подржава парцијално подударање, док кратки код и алијаси подржавају подударање префикса. Ако је постављен кратки код, након избора приказује се кратки код, а назив лебди из
- Када се `value` изостави, тренутни избор се задржава; када је неважећа, бира се прва ставка. Празна листа онемогућава поље за унос. При ажурирању листе, унет кључни појам се задржава.
- `input` је нативни елемент за унос. `getVal()` враћа потврђену вредност, а у случају празне листе враћа празан низ. `isEditing()` означава да тренутно постоји непотврђен унос.
- `setVal(value, notify = false)` поставља опцију, а подразумевано не покреће повратни позив. Вредности које не постоје се занемарују.
- `unmount()` затвара падајући мени и чисти чворове, слушалице и претплате на језик.
