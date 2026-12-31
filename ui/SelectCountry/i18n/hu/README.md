# Kereshető ország- vagy régióválasztó

A listát bontva közvetlenül választhat, vagy beírhatja a jelenlegi nyelv szerinti nevet, az angol nevet, a kétbetűs régikódot vagy a telefonos előtetet a szűréshez. Az iránybillentyűk és az Enter megerősíti a választást, az Esc pedig visszavonja. A beviteli mező a helyi nevet mutatja, a visszahívás pedig stabil kétbetűs régikódot ad vissza.

```js
const country = SelectCountry(form)
```

```js
const country = SelectCountry(form, onChange, 'CA')
country.setVal('JP')
```

- `SelectCountry(dom, onChange?, value?)` alapértelmezés szerint a jelenlegi felület nyelve alapján következteti le a kezdeti régiót. Nyelvváltás esetén megőrzi a kiválasztást és az éppen beírt keresőszó szövegét.
- `input` natív beviteli mező. A `getVal()` függvény visszaadja a megerősített régikódot. Az `isEditing()` jelzi, hogy éppen keresés folyik.
- `setVal(code, notify = false)` frissíti a választást, alapértelmezés szerint nem vált ki visszahívást. Az `unmount()` elbontja a csomópontot, az eseményfigyelőket és a nyelv-előfizetést.
- A választó újrahasznosítja a [SelectSearch](https://webc.site/zh/ui/SelectSearch) billentyűzetes interakcióját és virtuális görgetőcsíkját. A [InputPhone](https://webc.site/zh/ui/InputPhone) komponenssel közösen használja a [country](https://webc.site/zh/ui/country) adatokat. Egy régió csak egyszer jelenik meg, ugyanarra a telefonos előtétre hivatkozó különböző régiók külön-külön választhatók.
