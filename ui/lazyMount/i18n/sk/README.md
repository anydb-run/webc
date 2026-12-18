# Asynchrónne načítavanie modulov a načítavanie s opätovným pokusom

Nástroj na asynchrónne montovanie pieskoviska v čistej JS, ktorý počas montovania automaticky zobrazuje načítavaciu animáciu [Load](../Load/) v čistej CSS, rieši pretekanie a zrušenie dynamického `import()`, zachytáva chyby a vykresľuje tlačidlo opätovného pokusu po kliknutí; pri odmontovaní automaticky uvoľňuje životný cyklus podmodulov.

## Príklad použitia

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Načítanie zlyhalo, kliknite na opätovný pokus'
)
```

## Parametre a návratové hodnoty

- `host`: uzol kontajnera, do ktorého sa načíta modul
- `loader`: funkcia načítavania modulu vrátiaca Promise `() => import(...)`, ktorá musí predvolene exportovať `(dom) => unmount`
- `onReady`: voliteľný spätný volač po dokončení (spustí sa po úspešnom načítaní alebo vykreslení tlačidla na opätovný pokus)
- `errTextGet`: voliteľná funkcia na získanie textu chyby `() => string`
- Vráti čistiacu funkciu `unmount()`, ktorá zruší rozpracované načítavanie a odinštaluje už načítané podzobrazenia
