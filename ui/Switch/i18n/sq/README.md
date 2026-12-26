# Ndryshoni një cilësim

Klikoni tekstin, klikoni ndizësin ose përqendrohuni dhe shtypni hapësirën për ta ndërruar. Ndizësi përdor një kuti kontrolli origjinale dhe mbështet dërgimin e formularit, rivendosjen dhe veprimet me tastierë.

```js
const [input, init, unmount] = Switch(dom, true, showAvatar)
init('Avatar ekzistues')
```

- `Switch(dom, checked, onChange)` është çaktivizuar si parazgjedhje. Kur përdoruesi e ndërron, thirret opsionalisht `onChange(checked)` me një vlerë logjike.
- `init(text)` cakton etiketën e dukshme dhe emrin për lexuesit e ekranit. Mund të thirret përsëri kur ndryshohet gjuha; gjendja e ndizësit mbetet e pandryshuar.
- Përdorni `input.checked` për të lexuar ose vendosur gjendjen. Caktimi i vlerës në kod nuk e aktivizon thirrjen e kthimit. Vendosja e `input.disabled = true` mund ta çaktivizojë përkohësisht ndizësin.
- Thirrni `unmount()` për të hequr nyjen dhe dëgjuesit e ngjarjeve.
