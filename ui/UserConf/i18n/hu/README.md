# A fiókbeállításokat igény szerint kombinálhatja.

Az `init(load)` paranccsal hozza létre a beállítások oldalát, majd megjelenítési sorrendben `push`-olja a mezőket. Minden példányt külön-külön lehet konfigurálni; a hozzá nem adott mezők nem jelennek meg. A minimális konfigurációhoz csak egy mező szükséges.

```js
const settings = init(load).push(nameField(rename))
```

A beállítások oldal megnyitásakor először a `Load` szöveg jelenik meg, az adatok elkészülte után pedig az áttekintés. A menüt és a törlés megerősítő ablakát csak a kapcsolattartók listájának megnyitásakor tölti be; betöltés közben a `Load` szöveg jelenik meg. Csak a szerkesztési oldalra lépéskor tölti be a megfelelő komponenseket: a telefonszám-bevitelt, az ellenőrző kódot, a jelszót vagy a képvágó komponenst. A várakozás során visszaléphet; a késve érkező eredmények nem írják felül a jelenlegi oldalt.

A bemutatóban a „Meglévő profilkép" kapcsoló a feltöltés és a vágás két bejárata közötti összehasonlításhoz szolgál. Kikapcsolás után újból bekapcsolva visszaáll az utoljára mentett profilkép. A kapcsoló csak a demóra hat; integráláskor a megjelenítési állapotot az adatokban szereplő profilképcím határozza meg.

## Kombinált mező

A `push(...field_li)` ugyanazt a csatolási függvényt adja vissza, így láncolt hívás is lehetséges. Amikor a megnyitott oldalon új mezőket adunk hozzá, a meglévő beviteli mezők és a hitelesítő kód visszaszámlálása megmarad.

```js
const settings = init(load)
  .push(avatarField(upload), nameField(rename))
  .push(emailField(sendEmail, saveEmail, primaryEmail, removeEmail))
  .push(phoneField(sendPhone, savePhone, primaryPhone, removePhone))
  .push(passwordField(changePassword))

const off = initAuth(accountLi, switchAccount, signout, signoutAll, forget, settings)
```

Az `initAuth` az [Auth](https://webc.site/zh/ui/Auth) `init` metódusa. Közvetlenül a `const unmount = settings(dom, uid, onSaved, onBack)` is meghívható. Ha `onBack`-ot adunk át, a kezdőoldalon megjelenik a Vissza gomb. Sikeres mentés után az opcionális `onSaved` függvény hívódik meg, hogy a külső rendszer frissítse a fióksort. Az oldal elhagyásakor az `unmount()`-ot kell meghívni.

## Szerkesztési mód

- Ha nincs profilkép, a「Profilkép」szöveg jelenik meg; a szövegre vagy a ceruzára kattintva közvetlenül kiválasztható egy kép. Ha már van profilkép, a képre vagy a ceruzára kattintva az [ImgCrop](https://webc.site/zh/ui/ImgCrop) megnyílik, ahol újra vágható vagy lecserélhető a kép. A profilkép csak a mentés után frissül.
- A felhasználónév az [InlineEdit](https://webc.site/zh/ui/InlineEdit) segítségével helyben szerkeszthető. Enterrel menthető, Esc-cel visszavonható.
- A jelszó és a kapcsolattartási adatok önálló oldalon szerkeszthetők. Visszatéréskor a be nem küldött tartalom eldobásra kerül. A beállítások főoldalán csak a fő e-mail-cím és a fő telefonszám jelenik meg.

## Adatok lekérése

A `load(uid, signal)` a következőt adja vissza: `[felhasználónév, e-mail-címek listája, telefonszámok listája, profilkép címe, hogy van-e már beállítva jelszó]`. Minden kapcsolattartási adat `[érték, hogy fő-e]` formátumú. Minden kapcsolattartási típusból pontosan egy fő elem lehet; az üres listát `[]`-vel, a profilkép hiányát üres karakterlánccal jelöli. A jelszót nem szabad visszaadni.

```js
const profile = [
  'Mira',
  [['mira@example.com', true], ['work@example.com', false]],
  [['+8613900000000', true]],
  '/avatar/mira.webp',
  true
]
```

A `uid` azt a felhasználói azonosítót jelenti, amelyhez a beállítások megnyitásakor a sor tartozik; ez eltérhet a jelenlegi fiók azonosítójától. A szervernek az adott azonosító alapján kell ellenőriznie a bejelentkezési állapotot és a műveleti jogosultságokat. Sikertelen betöltés esetén újrapróbálható; a beállítások oldalának elhagyása megszakítja a betöltést, a késve érkező eredményeket pedig figyelmen kívül hagyja.

## Profil mentése

A visszahívás közvetlenül eredményt, vagy Promise-ot is adhat vissza. A feltöltés és az ellenőrző kód küldése kivételével a sikeres mentés `1`-et, az elutasítás `0`-t ad vissza, kérés hibás lefutása esetén kivételt dob. Sikertelen mentésnél a bevitel megmarad. Mentés közben ismételt beküldés nem engedélyezett. Visszatérés vagy a párbeszédablak bezárása után a beküldött műveletek tovább futnak, és sikeres befejezéskor a külső frissítést továbbra is jelzik.

- A `rename(uid, name)` a felhasználónevet menti el, a kezdő és záró szóközöket levágva; ez felel meg a fióklistában megjelenő névnek.
- A `upload(uid, file)` a levágott 512 × 512-es PNG fájlt fogadja el. Sikeres feltöltésnél a megjeleníthető profilkép-címet, hibásnál üres karakterláncot ad vissza. A profilkép megjelenítését az `avatarField(upload, renderAvatar)` függvénnyel testreszabható; a `renderAvatar(dom, url)` leoldó függvényt ad vissza. A profilkép-címet canvas-ból ki kell tudni olvasni. Ha a megjelenített érték egy erőforrás-azonosító, harmadik paraméterként a `source(value, container)` adható, amely olvasható képcímet ad vissza.
- Az `avatarField(upload, renderAvatar, source, min_size)` negyedik paramétere a levágás minimál oldalléptekét határozza meg az eredeti képen. Alapértelmezetten a kétszeres megjelenítési mérethez 256 pixelt őrzi meg. Alapértelmezett renderelésnél így írható: `avatarField(upload, undefined, undefined, 320)`. Ha a képbontás nem sikerül, vagy a méret nem elegendő, mentés nem lehetséges.
- A `changePassword(uid, current, next)` a jelszó módosítását végzi. Első jelszó beállításnál a `current` üres karakterlánc. A felület az új jelszót kétszer ellenőrzi, a szerver pedig a jelenlegi és az új jelszót ellenőrzi.

## Több e-mail-cím és telefonszám

A két elérési mód közös műveletekkel rendelkezik. Az elsőre a ceruza gombra kattintva közvetlenül új bejegyzés jön létre. Ha már létezik bejegyzés, a ceruza gombra kattintva a kezelési lista nyílik meg; az alsó plusz gombbal továbbiak is hozzáadhatók. Minden bejegyzés szerkeszthető. A többi elem menüjében elsődli státus adható, vagy az eltávolítás megerősíthető. Az elsődli elem eltávolításához először egy másikat kell elsődli tenni.

- A `send(uid, value, signal)` az új e-mail-címre vagy telefonszámra küld ellenőrző kódot; a következő küldésig várakozandó másodpercek számát adja vissza. Küldési hiba esetén kivételt dob. Szerkesztés megszakításakor a küldés leáll. A telefonszám a nemzetközi előtet tartalmazza, például `+8613900000000`.
- A `save(uid, previous, value, code)` ellenőrzi, majd hozzáadja vagy lecseréli az elérési módot. Hozzáadásnál a `previous` üres karakterlánc; az első elem automatikusan elsődli lesz. Cserénél a korábbi elsődli státus megmarad.
- A `primary(uid, value)` az adott értéket állítja be a típus egyetlen elsődli elemeként. Az eredeti elsődli elem általános elemként marad.
- A `remove(uid, value)` a nem elsődli elemet távolítja el.

## Bővítmény

A `settings.push(customField)` egyedi komponenst ad hozzá. A `customField(dom, uid, profile, onSaved, open)` a csomópontra, a felhasználói azonosítóra, az aktuális profilra, a frissítési visszahívásra és az aloldal megnyitását végző függvényre kap. A komponens [EditRow](https://webc.site/zh/ui/EditRow) összetételét használhatja; sikeres mentés után `onSaved?.()` hívandó, leoldó függvényt ad, amely felszabadítja a saját figyelőket és erőforrásokat.

Az `open(view)` bejárja az aloldalt. A `view(body, setTitle, back)` a `body`-n belül elhelyezi a tartalmat, a `setTitle(text)` hívásával frissíti a címet, leoldó függvényt ad. Sikeres mentésnél vagy megszakításkor a `back()` hívandó. Többszintű oldalak esetén az `open(view, previous)` megadhatja, hogyan legyen újjáépítve az előző oldal; elhagyásakor a beállítások főoldalára tér vissza.
