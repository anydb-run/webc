# Címkék szerinti kártyaszűrésre szolgáló legördülő választó

A szerver által közvetlenül kiadott `.TagFilter` legördülő menüt (`ui/Select` DOM-struktúráját) hidrogénezze interaktív `Select`-té; címke kiválasztása után rejtse el a scope-ban a nem egyező `.TlCard` elemeket, valamint azokat a `.TlYear` elemeket, amelyekben nincs látható kártya.

## Beillesztési szempontok

Adja át a `tagFilter(scope)` függvénynek azt a gyökércsomópontot, amely egyszerre tartalmazza a szűrősávot és az idővonal-kártyákat. A szűrés kizárólag ezt a konténert érinti. A fő sávot és a fiókot egy-egy alkalommal kell hozzákötni, megsemmisítéskor pedig külön-külön kell meghívni a hozzájuk tartozó tisztító függvényt. Az opcionális második paraméterrel megadható a kezdetben kiválasztott címke értéke; elhagyása esetén az összes címke szerepel.

## Használati példa

```js
// Az oldalról közvetlenül kiadott vagy klónozott scope tartalmazza a .TagFilter és a .TlCard[data-tag] elemeket
const un = tagFilter(scope)
```

## Megállapodások

- Az opciós csomópontok `.Opt[data-val]` formátumúak; üres `data-val` esetén az összes címke érvényes; az `.OptTxt` a címke neve, az opcionális `.OptMeta` pedig a cikkek száma
- A kártyák `.TlCard[data-tag]` attribútuma szóközökkel elválasztott címkéslugeket tartalmaz
- Visszaad egy eltávolító függvényt; a klónozott fióktartalomra ismét meghívható, és mindegyik önállóan szűr
