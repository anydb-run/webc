# Lagani virtualni overlay kontejner za trake pomicanja

Skriva izvorne trake za pomicanje i iscrtava plutajuće klizače za povlačenje na obje osi.

## Primjeri uporabe

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametri i povratne vrijednosti

- `dom`: vanjski host čvor s fiksiranom visinom ili širinom
- `axis`: smjer pomicanja, `'v'` (vertikalno) ili `'h'` (horizontalno)
- `cls`: dodatno ime klase stila
- Vraća `[inner, sync, unmount]`：kontejner sadržaja, funkcija za preračunavanje dimenzija i funkcija za uništavanje
