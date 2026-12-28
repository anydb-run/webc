# Kaskadë me zgjedhje të vetme që mbështet kërkimin sipas emrit, kodit të shkurtuar dhe pseudonimeve

Shkruani fjalë kyçe për të filtruar opsionet; përdorni shigjetat dhe Enter për të konfirmuar, ose klikoni me miun ose me ekranin prekës. Esc anulon redaktimin dhe rikthen opsionin fillestar. Kur fusha e inputit humb fokusin, përmbajtja që përputhet plotësisht konfirmohet automatikisht. Shtresa lundruese përdor [dropPanel](https://webc.site/zh/ui/dropPanel) për pozicionimin, ndërsa listat e gjata ripërdorin shiritin e lëvizjes virtuale të [Scroll](https://webc.site/zh/ui/Scroll); pas filtrimit, lartësia përshtatet sipas përmbajtjes.

```js
const city = SelectSearch(form)
city.init('Qytet', [['tokyo', 'Tokio'], ['paris', 'Paris']])
```

```js
const airport = SelectSearch(form, onChange, form)
airport.init('Aeroport', [
  ['pudong', 'Shangai Pudong', 'PVG', ['Shanghai', 'Pudong']],
  ['haneda', 'Tokio Haneda', 'HND', ['Tokyo', 'Haneda']]
], 'haneda')
```

- `SelectSearch(dom, onChange?, anchor?)` lidhet brenda `dom`. Kur përdoruesi konfirmon një opsion të ri, thirret `onChange(value)`. Shtresa lundruese është me të njëjtën gjerësi me fushën e inputit si parazgjedhje; mund të kalohet edhe një rresht formulari i kombinuar si element për rreshtim.
- `init(label, item_li, value?)` përditëson në vend etiketën dhe opsionet. Çdo element është `[vlerë unike, emër, kod i shkurtuar?, listë pseudonimesh?]`; të gjitha fushat janë vargje karakteresh, ndërsa lista e pseudonimeve është një varg vargjesh. Emri mbështet përputhjen pjessore, ndërsa kodi i shkurtuar dhe pseudonimet mbështesin përputhjen sipas parashtesës. Kur caktohet një kod i shkurtuar, ai shfaqet pas zgjedhjes, ndërsa emri shfaqet sipër.
- Kur `value` lëhet jashtë, zgjedhja aktuale ruhet; kur është e padevishme, zgjidhet elementi i parë. Një listë e zbrazët e çaktivizon fushën e inputit. Gjatë përditësimit të listës, fjalët kyçe që po shkruhen ruhen.
- `input` është një fushë inputi origjinale. `getVal()` kthen vlerën e konfirmuar; kur lista është e zbrazët, kthen një varg të zbrazët. `isEditing()` tregon nëse aktualisht ka një input të papohur.
- `setVal(value, notify = false)` cakton opsionin; si parazgjedhje, nuk nxit thirrjen e funksionit të kthimit. Vlerat që nuk ekzistojnë shpërfillen.
- `unmount()` mbyll shtresën lundruese dhe pastron nyjet, dëgjuesit dhe abonimet gjuhësore.
