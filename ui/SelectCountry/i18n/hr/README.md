# Polje za odabir zemlje ili regije s pretragom

Proširite popis za izravni odabir ili unesite naziv na trenutačnom jeziku, engleski naziv, dvoznamenkasti kod regije ili telefonski pozivni broj za filtriranje. Tipkama sa strelicama i Enterom potvrđujete, Escom otkazujete. U polju se prikazuje lokalizirani naziv, a povratna pozivica vraća stabilan dvoznamenkasti kod regije.

```js
const country = SelectCountry(form)
```

```js
const country = SelectCountry(form, onChange, 'CA')
country.setVal('JP')
```

- `SelectCountry(dom, onChange?, value?)` po zadanom zaključava početnu regiju prema jeziku trenutačnog sučelja. Pri promjeni jezika zadržavaju se opcije i pojam koji se unosi.
- `input` je izvorno polje za unos. `getVal()` vraća potvrđeni kod regije. `isEditing()` označava da je pretraživanje u tijeku.
- `setVal(code, notify = false)` ažurira odabir, po zadanom ne pokreće povratnu pozivicu. `unmount()` čisti čvorove, slušatelje i pretplate na jezik.
- Odabirnik ponovno koristi tipkovničku interakciju i virtualnu traku za pomicanje iz [SelectSearch](https://webc.site/zh/ui/SelectSearch). Zajedno s [InputPhone](https://webc.site/zh/ui/InputPhone) dijeli podatke iz [country](https://webc.site/zh/ui/country). Svaka se regija prikazuje samo jednom, a različite regije koje dijele pozivni broj mogu se odabrati zasebno.
