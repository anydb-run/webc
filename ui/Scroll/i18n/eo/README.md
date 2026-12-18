# Malpeza ujo por virtualaj supermetitaj rulstangoj

Kaŝu la originajn rulstangojn kaj desegnu flutantajn glitblokojn por tirado laŭ ambaŭ aksoj.

## Ekzemplo de uzado

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametroj kaj returnvaloroj

- `dom`: ekstera gastiga nodo kun fiksa alto aŭ larĝo
- `axis`：rulado direkto, `'v'` (vertikale) aŭ `'h'` (horizontale)
- cls: Aldona stila klasnomo
- Retonas `[inner, sync, unmount]`: enhava ujo, funkcio por rekalkuli la grandon kaj funkcio por detruo
