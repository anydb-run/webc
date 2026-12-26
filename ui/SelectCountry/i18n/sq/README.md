# Kuti e përzgjedhjes së shteteve ose rajoneve të kërkueshme

Zhvilloni listën për zgjedhje të drejtpërdrejtë, ose shkruani emrin e gjuhës aktuale, emrin në anglisht, kodin dyshifror të rajosit ose prefiksin e numrit telefonik për të filtruar. Përdorni shenjat e krahëve dhe Enter për të konfirmuar, Esc për të anuluar. Fusha e shkrimit tregon emrin lokalizuar, thirrja e kthimit kthen kodin stabil dyshifror të rajosit.

```js
const country = SelectCountry(form)
```

```js
const country = SelectCountry(form, onChange, 'CA')
country.setVal('JP')
```

- `SelectCountry(dom, onChange?, value?)` Me parazgjedhje vleron rajonin fillestar sipas gjuhës aktuale të ndërfaqes. Në ndërrim të gjuhës, ruhen opsionet dhe fjala kërkimore që po shkrutet.
- `input` është fushë natyrale hyrjeje. `getVal()` kthen kodin e konfirmuar të rajonit. `isEditing()` tregon se po kryhet kërkim.
- `setVal(code, notify = false)` përditëson përzgjedhjen, si parazgjedhje nuk aktivizon thirrje kthyese. `unmount()` pastron nyjet, dëgjuesit dhe abonimet e gjuhës.
- Zgjedhësi ripërdor ndërveprimin me tastierë dhe shtyllën rrotulluese virtuale të [SelectSearch](https://webc.site/zh/ui/SelectSearch). Përdor të njëjtat të dhëna [country](https://webc.site/zh/ui/country) si [InputPhone](https://webc.site/zh/ui/InputPhone). Një rajon shfaqet vetëm një herë, rajonet e ndryshme që ndajnë numrin e njëjtë të rajonit mund të zgjidhen veç e veç.
