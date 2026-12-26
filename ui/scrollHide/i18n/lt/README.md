# Slinkant žemyn – paslėpti, slystant aukštyn – parodyti

Stebima slenkamojo konteinerio judėjimo kryptis ir pagal „debounce" slenksčio vertę suaktyvinama naršymo juostos arba plaukiojančios įrankių juostos suspaudimo ir rodymo būsena.

## Integravimo pagrindiniai momentai

Būtini parametrai – slenkančioji talpykla ir `onChange(hidden, floated)`. `offset` nustato tašką, nuo kurio elementas pradeda plaukioti, o `delta` – kiek reikia paslenkti, kad pasikeistų matomumas. Atsako funkcija suveikia tik tada, kai būsenos pasikeičia; palikus puslapį, reikia iškvieti grąžinamą atjungimo funkciją.

## Naudojimo pavyzdys

```js
import scrollHide from './ui/scrollHide/_.js'

const un = scrollHide(scroll_view, (hide) => {
  nav.classList.toggle('Hide', hide)
})
```

## Parametrai ir grąžinamos reikšmės

- `scroll_view`: slenkamojo stebėjimo konteinerio elementas
- `onChange(hide)`: būsenos pasikeitimo grįžtamasis kvietimas – slystant žemyn (paslepiant) perduodama `true`, slystant aukštyn (rodomant) – `false`
- `offset = 48`: viršutinė saugos slenkstinė vertė – jei slenkimo atstumas neviršija šios vertės, elementas visada rodomas
- `delta = 6`: „debounce" žingsnio slenkstinė vertė – filtruojami nedideli drebėjimai, kad išvengta dažno mirksėjimo
- Grąžinama valymo funkcija `unmount()`, skirta atjungti slenkamojo stebėjimo klausiklį
