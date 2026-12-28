# Oni povas mane enigi aŭ elekti daton, monaton kaj jaron el la kalendaro

Elektu la deziratan precizecon laŭbezone. Uzadu `InputDate` por la forira dato, `InputMonth` por la faktura monato kaj `InputYear` por la diplomiĝa jaro. Monatoj kaj jaroj ne estas kompletigitaj per fikciaj tagoj aŭ monatoj.

```js
const departure = InputDate(form)
departure.init('Forira dato')
```

## Enigo kaj elekto

- Enigu `20280229`, `2028/2/29` aŭ `2028-2-29`; post premado de Enirigo aŭ foriro el la eniga kampo, ĝi estos unueforme montrata kiel `2028-02-29`. Nevalidaj datoj restas senŝanĝitaj kun averto; premu Esc por reakiri la lastan validan valoron.
- Klaku la kalendaron dekstre aŭ premu ↓ en la eniga kampo por malfermi ĝin. Klaku la jaron aŭ monaton supre por salti al alia elekto; la maldekstraj kaj dekstraj butonoj ŝanĝas paĝojn. Ĉiu semajno komenciĝas lunde.
- En la datotabulo moviĝu per la direkttastoj; paĝumu per Page Up kaj Page Down, kaj elektu per Enirigo aŭ Spaco. Premu Esc por fermi; dum la trarigardo la jam elektita valoro ne ŝanĝiĝas.
- Sube oni povas malplenigi la valoron aŭ elekti la nunan tagon, monaton aŭ jaron laŭ la loka dato de la aparato.

## Precizeco kaj returnitaj valoroj

```js
const bill = InputMonth(form, onChange),
  graduation = InputYear(form)

bill.init('Faktura monato')
bill.setVal('2026-06')
graduation.init('Jaro de diplomiĝo')
graduation.setVal('2024')
```

- La sama modulo defaŭlte eksportas `InputDate`, kaj nomite eksportas `InputMonth` kaj `InputYear`. Ĉiuj tri enirpunktoj akceptas montilan kontejneron kaj opcian `onChange(value)`.
- La valoroj estas respektive `YYYY-MM-DD`, `YYYY-MM` kaj `YYYY`, kun jaroj de 0001 ĝis 9999. Post malplenigo la valoro estas `''`. Notifo sendatas nur kiam la validaj valoroj submetitaj de la uzanto ŝanĝiĝas.
- `init(label)` ĝisdatigas la flotan etikedon. Dum ŝanĝo de lingvo oni povas denove voki ĝin, konservante la enigajn, elektajn kaj trarigardajn poziciojn.
- `setVal(text, notify = false)` skribas kaj ordigas la formaton. Ĝi returnas `true` ĉe sukceso, sed `false` ĉe nevalida valoro, konservante la antaŭan valoron. Transdonu `true` por ricevi notifon kiam la valoro ŝanĝiĝas.
- `getVal()` returnas la lastan validan valoron submetitan de la uzanto. `input` estas la natura eniga kampo kaj subtenas la agordojn `name`, `required` kaj `disabled`. Por legi la ne submetitan originalan tekston, uzu `input.value`.
- `unmount()` fermas la kalendaron kaj forigas la nodojn kaj aŭskultilojn.
