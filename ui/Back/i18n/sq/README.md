# Butoni rrumbullakët me xham të mjegullt për kthim

Buton rrumbullakët me xham të mjegullt për kthim, i përputhur me specifikimet e butonave globalë të mjetëve, me mbështetje për navigim lidhjesh dhe kthime të përshtatshme për klikim.

## Shembull përdorimi

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Parametrat dhe vlerat e kthyera

- `dom`: nyja pritëse e montimit
- `href`: adresa e lidhjes për navigim, me vlerën e paracaktuar `'/'`; kur dërgohet një varg bosh, renderizohet si buton i klikueshëm
- `onTap(e)`: kthim opsional për klikim
- Vlera e kthyer: `unmount()`, funksioni pastrues që heq nyjen dhe çliron abonimet për ngjarjet dhe gjuhën
