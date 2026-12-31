# Mermaid folyamatábrák konvertálása SVG-vé

A bemutatóterületen válthat a gyorsítótár-ág, a sikertelen műveletek újrapróbálása és a szolgáltatáscsoportok között; a forráskód szerkesztésével azonnal megtekinthető az eredmény. Minden példa módosítását külön megőrizzük; a „Példa visszaállítása" gomb csak az aktuális példát állítja vissza.

A böngésző és a szerver egyaránt képes közvetlenül létrehozni a folyamatábrákat, anélkül, hogy hozzáférne az oldal elemeihez. A `Md` Markdown-komponens csak akkor tölti be a renderelőt, ha `mermaid`-kódblokkot talál.

```js
const svg = mermaid(`flowchart TD
  subgraph api["Hozzáférési réteg"]
    direction LR
    A["Portál<br>9000"] --> B["Szolgáltatás"]
  end
  B ==>|Írás| C[("Tároló")]\`)
```

- A `mermaid(src)` szinkron módon visszaadja az SVG-karakterláncot. Ha a diagramtípus nem támogatott vagy nincsenek csomópontok, üres karakterláncot ad vissza, az `Md` pedig megőrzi az eredeti kódblokkot.
- A `isFlowchart(src)` csak a `flowchart` vagy `graph` deklarálását ellenőrzi; önállóan beolvasva nem tölti be az elrendezési és rajzolási kódot.
- Ha el kell olvasni a csomópontok koordinátáit, egymás után meghívható a `parseFlow(src)`, a `layoutGraph(parsed)` és a `renderSvg(layout)`. Értelmezési hiba esetén a `parseFlow` értéke `null`.

## Elrendezés

- Támogatja a `TD`, `TB`, `BT`, `LR` és `RL` irányokat. A beágyazott csoportoknál a `direction` segítségével külön is megadható az irány.
- A csoportcím a keret fölött helyezkedik el, a bal oldali rövid vonal pedig a kerethez igazodik. A rétegeken átívelő összeköttetések a középső réteg külső oldalán kerülnek elvezetésre. Szűk képernyőn az `Md` diagramján belül vízszintesen lehet görgetni.
- A csatlakozás két oldalán elhagyhatók a szóközök, például `A-->B`. Az `A & B --> C` ágakat egyesít, az `A -.->|Újrapróbálás| A` pedig önhivatkozást rajzol.
- A csomópontok `<br>`, `\n` vagy idézőjelek közötti sortöréssel több sorba rendezhetők. Az első sor a nevet jeleníti meg, a következő sorok kisebb betűmérettel tartalmazzák a leírást.
- Támogatja a téglalap, a lekerekített sarkú téglalap, a kapszula, a henger, a rombusz, a kör és az al-folyamat csomópontjait, valamint a folytonos, szaggatott és vastag vonalakat, illetve a kétirányú nyilakat.

A csomópontok `A@{ shape: cyl, label: "数据库" }` formában is megadhatók. A nem támogatott alakzatoknál a címke téglalapban jelenik meg. A csatlakozások sorszámozhatók; az animációkat és az egyedi görbéket egyelőre nem kezeljük.

## Bővítés és ellenőrzés

- Új csomópontszintaxis hozzáadásakor regisztrálni kell a kezdő- és zárójelöket, valamint az alakzat nevét a `node.js` alakzattáblázatában. A hosszabb kezdőjelöket a rövidebbek elé kell helyezni; például előbb a `[[`, majd a `[` kerül felismerésre.
- A `scan.js` feladata az utasítások, tulajdonságok és címkék határainak meghatározása. Az idézőjelek belső vesszői, pontosvesszői és sortörései változatlanul megmaradnak, a tulajdonságértékekben a zárójelek ágyazhatók. A stílust továbbra is a `style.js` külön ellenőrzi.
- A `rank.js` explicit verem segítségével járja be a csomópontokat, és csak a szintek kiszámításakor távolítja el a visszacsatoló és a duplikált éleket. A `route.js` az eredeti csatlakozások alapján osztja ki a portokat; a görbéket csak akkor mintavételezi, ha a diagram csatlakozáscímkéket tartalmaz.
- A szintaxis vagy az elrendezés módosítása után futtassa a `bun test test/mermaid.test.js test/dist.test.js` parancsot a diagramstruktúra, a koordináták és a szükség szerint betöltött terjedelem ellenőrzéséhez. Az oldalon található bemutatóval ismételje meg az ágak, az önhivatkozások és a csoportosítások vizsgálatát.

## Színhasználat

A legkülső csoport és az összeköttetések címkéje átlátszó, a beágyazott csoportok világosszürkések, a csomópontok pedig fehér háttérűek. Az összeköttetések a címke kereténél megszakadnak, így nem haladnak át a szövegen. Alapértelmezés szerint nem használatos árnyék.

- A `--mmd-border` egységesen szabályozza a csoportok és a csomópontok keretét.
- A `--mmd-accent` szabályozza a címke rövid vonalát, a vastag vonalat és annak címkéjét; alapértelmezésben a webhely főszínét, a `--c-main` értékét használja. A `--mmd-line` az egyszerű összeköttetéseket szabályozza.
- A `--mmd-fg` és a `--mmd-sub` rendre a fő szöveget és a kiegészítő leírást szabályozza. Az összeköttetések címkéje félkövér, kerete azonos színű a szöveggel, szélességét a szöveg vonalvastagsága alapján állítjuk be. A vastag vonal címkéje a főszínt, az egyszerű címke pedig a kiegészítő szöveg színét használja.
- A `--mmd-group` a beágyazott csoportok háttérszínét, a `--mmd-card` pedig a csomópontok háttérszínét szabályozza. A `--mmd-node` felülírhatja a csomópontok háttérszínét.
- A diagramban a `style` vagy a `classDef` segítségével megadott csomópontszínek megelőzik az alapértelmezett stílust.
