# A dátum, a hónap és az év kézzel is beírható, vagy naptárból is kiválasztható

A szükséges pontosság szerint válasszon. Az indulási dátumhoz az `InputDate`-t, a számlázási hónaphoz az `InputMonth`-ot, a végzési évhez pedig az `InputYear`-t használja. A hónapok és évek nem egészülnek ki fiktív nappal vagy hónappal.

```js
const departure = InputDate(form)
departure.init('Indulási dátum')
```

## Bevitel és kiválasztás

- Írja be a `20280229`, a `2028/2/29` vagy a `2028-2-29` értéket; az Enter lenyomása vagy a beviteli mező elhagyása után egységesen `2028-02-29` formátumban jelenik meg. Érvénytelen dátum esetén az eredeti szöveg megmarad, és hibaüzenet jelenik meg; az Esc-vel visszaállítható az utolsó érvényes érték.
- Kattintson a jobb oldali naptárra, vagy nyomja meg a ↓ billentyűt a beviteli mezőben a megnyitáshoz. A tetején lévő év vagy hónap kattintásával ugorhat, a bal és jobb gombokkal lapozhat. Minden hét hétfővel kezdődik.
- A dátumcellákban a nyílbillentyűkkel mozoghat, Page Up és Page Down billentyűkkel lapozhat, Enter vagy szóközzel kiválaszthat. Az Esc-vel bezárható; a böngészés során a már kiválasztott érték nem változik.
- Lent kiüríthető a mező, vagy az eszköz helyi dátuma alapján kiválasztható a mai nap, a jelenlegi hónap vagy az aktuális év.

## Pontosság és visszaadott értékek

```js
const bill = InputMonth(form, onChange),
  graduation = InputYear(form)

bill.init('Számlázási hónap')
bill.setVal('2026-06')
graduation.init('Végzési év')
graduation.setVal('2024')
```

- Ugyanaz a modul alapértelmezett exportként adja az `InputDate`-t, név szerinti exportként pedig az `InputMonth`-ot és az `InputYear`-t. Mindhárom belépési pont fogad egy csatolási tartályt és egy opcionális `onChange(value)` függvényt.
- Az értékek rendre `YYYY-MM-DD`, `YYYY-MM` és `YYYY` formátumúak, az évi tartomány 0001 és 9999 közötti. Kiürítéskor az érték `''`. Csak akkor érkezik értesítés, ha a felhasználó által beküldött érvényes érték megváltozik.
- `init(label)` frissíti a lebegő címkét. Nyelvváltás esetén ismét meghívható; a bevitel, a kiválasztás és a böngészési pozíció megmarad.
- `setVal(text, notify = false)` beírja és rendezett formátumban tünteti fel. Sikeres esetben `true`-t, érvénytelen esetén `false`-t ad vissza, és az eredeti értéket megtartja. `true` átadásakor érték változás esetén értesítés is küldhető.
- `getVal()` visszaadja az utolsó beküldött érvényes értéket. Az `input` egy natív beviteli mező, amely támogatja a `name`, a `required` és a `disabled` tulajdonság beállítását. A még be nem küldött eredeti szöveg az `input.value`-val olvasható le.
- `unmount()` bezárja a naptárat, eltávolítja az elemeket és az eseményfigyelőket.
