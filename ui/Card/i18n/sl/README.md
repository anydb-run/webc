# Breševne matirane steklene kartice in seznami

Prolučne steklene kartice za povezave/ukrepe in prilagodljiv mrežni seznam; ob postavitvi kazalnika se na desni pokaže tanka puščica in podprt je poudarek aktivnega stanja.

## Primer uporabe

```js
const [setList, setActive, unmount] = Card(
  host,
  [['Copy', 'Komponenta za kopiranje z enim klikom', '/Copy']],
  ([name]) => console.log(name)
)
```

## Parametri in izvozi

- Privzeto izvaža `Card(dom, item_li, onPick)`: pripenja mrežo kartic, kjer je vsak element `[name, brief, href?]`, in vrača `[setList, setActive, unmount]`
- Imenovan izvoz `cardOne(dom, name, brief, href, onTap)`: namesti eno kartico in vrne `unmount()`
