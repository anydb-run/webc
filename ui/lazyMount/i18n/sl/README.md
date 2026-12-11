# Asinhrona montaža modulov in nalagalnik za ponovni poskus

Čisto asinhrono orodje JS za priklop peskovnikov; med priklopom samodejno prikaže animacijo nalaganja [Load](../Load/), izdelano zgolj s CSS-jem, ter obravnava preklic tekmovalnih operacij pri dinamičnem `import()`, zajema napake in prikaže gumb za ponovni poskus ob kliku; ob odstranitvi pa samodejno očisti življenjski cikel podmodulov.

## Primer uporabe

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Nalaganje ni uspelo, kliknite za ponovni poskus'
)
```

## Parametri in vračane vrednosti

- `host`: vozlišče vsebnika za montažo
- `loader`: funkcija za nalaganje modulov, ki vrne Promise `() => import(...)`, ter mora imeti privzeti izvoz `(dom) => unmount`
- `onReady`: neobvezna povratna klica ob zaključku (se sproži po uspešni montaži ali izrisu gumba za ponovni poskus)
- `errTextGet`: neobvezna funkcija za branje besedila ob neuspehu `() => string`
- Vrne čistilno funkcijo `unmount()`, ki prekliče nedokončano nalaganje in odstrani že montirane podpoglede
