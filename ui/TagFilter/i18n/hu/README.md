# Címkék szerinti kártyaszűrésre szolgáló legördülő választó

A szerver által közvetlenül kiadott `.TagFilter` legördülő menüt (`ui/Select` DOM-struktúráját) hidrogénezze interaktív `Select`-té; címke kiválasztása után rejtse el a scope-ban a nem egyező `.TlCard` elemeket, valamint azokat a `.TlYear` elemeket, amelyekben nincs látható kártya.

## Használati példa

```js
// Az oldalról közvetlenül kiadott vagy klónozott scope tartalmazza a .TagFilter és a .TlCard[data-tag] elemeket
const un = tagFilter(scope)
```

## Megállapodások

- Az opciós csomópontok `.Opt[data-val]` formátumúak; üres `data-val` esetén az összes címke érvényes; az `.OptTxt` a címke neve, az opcionális `.OptMeta` pedig a cikkek száma
- A kártyák `.TlCard[data-tag]` attribútuma szóközökkel elválasztott címkéslugeket tartalmaz
- Visszaad egy eltávolító függvényt; a klónozott fióktartalomra ismét meghívható, és mindegyik önállóan szűr
