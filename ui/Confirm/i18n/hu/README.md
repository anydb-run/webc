# Várakozás a felhasználó megerősítésére az művelet végrehajtása előtt

Frissítési tokenek, rekordok törlése és más, ismételt megerősítést igénylő műveletek esetén használható. A megerősítésre kattintva `true` kerül visszaadásra, a lemondás, az Esc billentyű lenyomása, a fedőrétegre vagy az alábbi bezáró gombra kattintás esetén pedig `false`. A párbeszédpanel bezárása és az eredeti fókuszpont visszaállítása után a hívó fél döntheti el, hogy elindítja-e a kérést.

```js
if (await Confirm('Frissítési token?')) await refresh()
```

## A gombok elnevezése a művelet alapján

```js
const accepted = await Confirm(
  'Token törlése?',
  'A törlés után nem állítható vissza; a kapcsolódó alkalmazások elveszítik hozzáférési jogosultságukat.',
  'Token törlése',
  'Megőrzés'
)
if (accepted) await removeToken()
```

- A `Confirm(title, detail?, accept?, cancel?)` függvény `Promise<boolean>` értéket ad vissza. A cím kötelező, az ismertető alapértelmezés szerint rejtett, a gombok pedig alapértelmezés szerint „Megerősítés" és „Lemondás" feliratúak.
- Minden szöveg tiszta szövegként jelenik meg. Megnyitáskor a fókusz a Lemondás gombon helyezkedik el; a Tab billentyűvel váltható a gombok között, Enterrel vagy szóközkel pedig végrehajtható az aktuális művelet.
- Minden hívás külön várakozást igényel. Több panel egymásra nyitásakor az Esc billentyű csak a legfelső panel lemondását eredményezi.

## A szöveg frissítése és az előre történő bezárás

```js
const [result, init, close] = confirmOpen('Token törlése?')
init('Token törlése?', 'A törlés után nem állítható vissza.', 'Törlés', 'Megőrzés')
```

- A `init(title, detail?, accept?, cancel?)` függvényt a lap `$i18n` visszahívásában kell meghívni; így a szöveg helyben frissül, a fókuszpont pedig megmarad. A gombok alapértelmezett felirata a nyelv változásával frissül.
- A lap leépítésekor hívja meg a `close()` függvényt; ez csak az aktuális megerősítést mondja le, ismételt hívása nem jár hatással. Az `await result` visszatérési értéke megegyezik az `await Confirm(...)` értékével.
- Egyedi [Box](https://webc.site/zh/ui/Box) elrendezés használatakor a `confirmMount(card, done)` függvény `[init, unmount]` értéket ad vissza. A gombra kattintás `done(true)` vagy `done(false)` hívást eredményez; a bezárást és a leépítést a külső réteg kezeli.
