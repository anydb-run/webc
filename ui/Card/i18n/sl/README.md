# Breševne matirane steklene kartice in seznami

Prolučne steklene kartice za povezave/ukrepe in prilagodljiv mrežni seznam; ob postavitvi kazalnika se na desni pokaže tanka puščica in podprt je poudarek aktivnega stanja.

## Primer uporabe

```js
const [setList, unmount] = Card(
  host,
  [['Copy', 'Komponenta za kopiranje z enim klikom', '/Copy']],
  ([name]) => console.log(name)
)
```

## Parametri in izvozi

- Privzeti izvoz `Card(dom, item_li, onPick)`: namesti mrežo kartic, kjer ima vsaka obliko `[name, brief, href?]` in vrne `[setList, unmount, setActive]`
- Imenovan izvoz `cardOne(dom, name, brief, href, onTap)`: namesti eno kartico in vrne `unmount()`
