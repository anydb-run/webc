# Targetes i llistes de vidre esmerilat sense costures

Targetes de vincles/operacions amb aspecte de vidre semitransparent i llistes de graella adaptatives; en passar-hi el cursor, apareix una fletxa fina a la dreta i admeten un estat actiu ressaltat.

## Exemples d'ús

```js
const [setList, unmount] = Card(
  host,
  [['Copy', 'Copia el component amb un sol clic', '/Copy']],
  ([name]) => console.log(name)
)
```

## Paràmetres i exportacions

- Per defecte, s'exporta `Card(dom, item_li, onPick)`：munta la graella de targetes, on cada element és `[name, brief, href?]`, i retorna `[setList, unmount, setActive]`
- Exportació anomenada `cardOne(dom, name, brief, href, onTap)`：munta una única targeta i retorna `unmount()`
