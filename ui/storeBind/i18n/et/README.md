# Kahepoolne sidumine kohaliku salvestusruumi ja lehe oleku vahel

Sirvumisevahendis seota sõne võtme nime järgi. Kasuta [store](https://webc.site/zh/ui/store) salvestuse lugemiseks ja kirjutamiseks, [rx](https://webc.site/zh/ui/rx) sama lehe instantside sünkroonimiseks ning [dom](https://webc.site/zh/ui/dom) salvestuse jälgijate jagamiseks kahtede vahel.

```js
const [save, unbind] = storeBind('draft:title', (value) => {
  input.value = value
})
const off = $on(input, 'input', () => save(input.value))
const unmount = $un([unbind, off])
```

- `storeBind(key, apply)` võtab parameetriteks mittetühi võtme nime ja uuendusfunktsiooni. Esimesel seotamisel kutsutakse kohe `apply(value)`. Kui kirje puudub või salvestus pole kättesaadav, edastatakse tühi sõne.
- `save(value)`  kirjutab stringi ja teavitab teisi samanimelisi sidemeid, ilma algatajale tagasi kirjutamata. Korduvaid väärtusi ei teatata. Vahelehtede vaheliste muudatuste või salvestise kustutamise korral loetakse see võti uuesti.
- Erinevate väljade jaoks kasutatakse erinevaid võtmepiirkondi. Kui salvestusruum pole saadaval, saab ikkagi sünkroonida praegusel lehel juba kinnitatud instantsid.
- `unbind()` tühistab sidestuse ja desaktiveerib sellest tagastatud kirjutamisfunktsiooni. Seda saab kutsuda korduvalt.
