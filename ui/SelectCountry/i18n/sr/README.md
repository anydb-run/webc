# Поље за избор земље или региона које се може претраживати

Отворите листу и изаберите директно или унесите назив на тренутном језику, енглески назив, двословни код региона или позивни број за филтрирање. Користите тастере са стрелицама и Enter за потврду, а Esc за одустајање. Поље за унос приказује локализовани назив, а повратна функција враћа стабилан двословни код региона.

```js
const country = SelectCountry(form)
```

```js
const country = SelectCountry(form, onChange, 'CA')
country.setVal('JP')
```

- `SelectCountry(dom, onChange?, value?)` подразумевano zaključuje početni region na osnovu jezika trenutnog interfejsa. Pri promeni jezika zadržavaju se izabrane opcije i trenutno uneta pretraga.
- `input` je izvorno polje za unos. `getVal()` vraća potvrđeni kod regiona. `isEditing()` označava da se trenutno vrši pretraga.
- `setVal(code, notify = false)` ažurira izbor i po defaultu ne pokreće callback. `unmount()` čisti čvor, listener-e i preplate na promene jezika.
- Selektor ponovo koristi tastaturske interakcije i virtuelno skrolovanje iz [SelectSearch](https://webc.site/zh/ui/SelectSearch). Sa [InputPhone](https://webc.site/zh/ui/InputPhone) deli podatke iz [country](https://webc.site/zh/ui/country). Svaka zemlja se prikazuje samo jednom, a zemlje koje dele isti pozivni broj mogu se izabrati odvojeno.
