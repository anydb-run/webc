# Kerge klaaslaadne hõljuvate mullide vihjekomponent

Vihjeballooni saab paigutada käivitava elemendi kohale, alla, vasakule või paremale. See kuvatakse hiirega üle sõitmisel või klaviatuurifookusel ning kaob, kui hiir liigutatakse ära. Kui balloon peab jääma nähtavale või sisuga tuleb suhelda, kutsuge välja `setOpen(true)` ja pärast kasutamist kutsuge välja `setOpen(false)`, et fikseerimine eemaldada.

## Ühendamise põhipunktid

Vaja on kahte renderdusfunktsiooni, mis loovad vastavalt käivitusala ja ballooni sisu. Mõlemad võivad tagastada puhastusfunktsiooni. Manuaalsel juhtimisel avage `setOpen(true, cls)` abil ja lisage olekustiil, sulgege `setOpen(false)` abil ning vabastage mõlemad alad `unmount()`.

## Kasutusnäide

```js
const [setOpen, unmount] = Pop(
  container,
  (trig) => $txt(trig, 'Hover me'),
  (tip) => $txt(tip, 'Tooltip content'),
  'top'
)
```

## Parameetrid ja tagastusväärtused

- `dom`: paigutuse emasõlm
- `triggerRender(trig)`: paigutab käivitusala sisu ja võib tagastada puhastusfunktsiooni
- `popRender(tip)`: paigutab mulli sisu ja võib tagastada puhastusfunktsiooni
- `pos`: väljapopitamise suund; toetab väärtusi `'top'`, `'bottom'`, `'left'`, `'right'`; vaikeväärtus on `'top'`. Kui kasutatakse `'start'` või `'end'`, vahetab balloon automaatselt külge vastavalt lehekülje kirjutamissuunale.
- `cls`: juuresõlmele lisatav täiendav klassinimi
- tagastab `[setOpen, unmount]`: `setOpen(open, extra_cls)` võimaldab käsitsi lülitada ja lisada olekuklasse (nt `'Done'`), `unmount()` kasutatakse desinstallimiseks ja puhastamiseks
