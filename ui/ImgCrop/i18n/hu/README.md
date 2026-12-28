# Kivágási terület kijelölése az eredeti képen

Kattintson a fenti miniatűrre, és kipróbálhatja az eredeti kép kivágását öt különböző arányban. A minta váltásakor a kijelölőkeret visszatér a kép középpontjába. Az alábbi feltöltési ikon segítségével helyi kép választható ki.

Az eredeti kép az arányainak megfelelően kitölti a kivágási terület szélességét. Ha a kép magassága meghaladja a megjelenítési terület magasságának 40%-át, görgethetővé válik; mobiltelefonon a kijelölőkereten kívül felfelé vagy lefelé húzva lehet görgetni. Az előnézeti és a feltöltési gomb mindig a kivágási terület alatt található.

Húzza a kijelölőkeretet a helyzetének módosításához, vagy húzza az egyik sarkát, illetve két ujjal állítsa be a méretét. A kereten kívüli területre kattintva a kijelölőkeret az adott helyre helyezhető. Alul valós idejű előnézet jelenik meg a kör alakú profilképről; exportálás során a négyzet mind a négy sarka megmarad.

## Minimális kivágási méret

Az `ImgCrop(dom, url, onReady?, min_size?)` negyedik paramétere a kivágókeret eredeti képen mért minimális oldalhossza pixelben; pozitív egész számot kell megadni. Alapértelmezés szerint a 128 pixeles profilkép 2-szeres felbontású képernyőn történő megjelenítése alapján számítódik, így a minimális oldalhossz 256 pixel. Ugyanez az érték érvényes minden eszközön, a megadott értéket pedig közvetlenül alkalmazzák.

Például az `ImgCrop(dom, url, undefined, 320)` esetén a kijelölőkeretnek legalább 320 × 320 pixelesnek kell lennie. Ha az eredeti kép bármelyik oldala rövidebb 320 pixelnél, a felület arra kéri a felhasználót, hogy válasszon másik képet. Ha biztosítani kell, hogy az exportált 512 × 512 pixeles kép ne nagyítsa fel az eredetit, adja meg az `512` értéket.

## A kép mentése

A Mentés gomb a külső űrlapon található. Amikor a felhasználó rákattint a Mentésre, a hívó fél a `file()` segítségével lekérdezheti a kivágás eredményét.

Az eredeti kép fókuszálása után a nyílbillentyűkkel mozgatható a kijelölőkeret; a Shift lenyomva tartásával pixelről pixelre finomhangolható. A pluszjel billentyűvel bővíthető, a mínuszjel billentyűvel pedig csökkenthető a kijelölőkeret mérete.

```js
const { stage, canvas, file, unmount } = ImgCrop(dom, url, (ready) => {
  save.disabled = !ready
})

const submit = async () => {
  const image = await file()
  if (image) return upload(image)
}
```

- A `url` értéke lehet a jelenlegi profilkép címe vagy egy helyi fájl ideiglenes címe is. Doménen kívüli képek esetén a képszolgáltatásnak engedélyeznie kell, hogy a jelenlegi oldal CORS segítségével lekérdezhesse őket. Az előnézet jobb oldalán található feltöltési ikonra kattintva újra választható JPG, PNG vagy WebP kép.
- A `onReady(ready)` paraméter opcionális. A betöltés vagy a képváltás kezdetekor `false` értéket kell átadni. A kép dekódolása közben a [Load](https://webc.site/zh/ui/Load) jelenik meg; a `true` értéket csak akkor kell átadni, ha a méret megfelel az előírásoknak, és az előnézet is sikeresen megrajzolódott.
- A `stage` az eredeti képet és a kijelölőkeretet jeleníti meg, és átveszi a billentyűzet fókuszt. A `canvas` a kivágás előnézetét jeleníti meg.
- A `file()` aszinkron módon visszaad egy 512 × 512 pixeles PNG-fájlt. Ha a kép még nem áll készen, `null` értéket ad vissza. A komponens kizárólag a kivágásért felelős; a feltöltést a hívó fél kezeli.
- A `unmount()` eltávolítja a komponenst, és felszabadítja a képváltás során létrehozott belső ideiglenes címeket. A megadott ideiglenes címet a hívó félnek kell felszabadítania az eltávolítás után.
