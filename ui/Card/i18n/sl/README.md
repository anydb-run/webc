# Breševne matirane steklene kartice in seznami

Prolučne steklene kartice za povezave/ukrepe in prilagodljiv mrežni seznam; ob postavitvi kazalnika se na desni pokaže tanka puščica in podprt je poudarek aktivnega stanja.

## Ključne točke za povezavo

Za priklop komponente pokličite `Card(dom)`, nato pa s `init(item_li, index?)` prikažite običajne povezave – za preusmeritev skrbi brskalnik. Ko predate `onPick(item, index)`, ob kliku najprej zamenja izbrani element, nato pa izvorni zapis in indeks posreduje povratnemu klicu, ki ga obdela aplikacija. Poudarek odstranite s `setActive(-1)`, ob zapustitvi strani pa pokličite `unmount()`.

## Primer uporabe

```js
const [init, setActive, unmount] = Card(host, openCard)
init([['Copy', 'Komponenta za kopiranje z enim klikom', '/Copy']], 0)
```

## Parametri in izvozi

- `Card(dom, onPick?)` vrne `[init, setActive, unmount]`. Vsak element ima obliko `[name, brief, href?]`. Če pri `init` manjka indeks, se ohrani še veljavno izbrano mesto.
- Imenovan izvoz `cardOne(dom, name, brief, href, onTap)`: namesti eno kartico in vrne `unmount()`
- `.Card > .Name` uporablja vodoravno prožno postavitev s prelomom vrstic, kar omogoča enakomeren prikaz oznak stanja drugo ob drugem poleg naslova
- `.Card.Draft`: varianta stanja osnutka s prekinano jantorno tanko obrobo in svetlo toplo steklasto podlago; služi za ločevanje neobjavljenih postavk v razvojnem načinu
