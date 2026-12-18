# Lengvas stiklinės būsenos iššokančių burbulų pranešimų komponentas

Apie suveikimo elementą tvirtinami iššokantys pranešimų burbulai keturiomis kryptimis – viršuje, apačioje, kairėje ir dešinėje; jie sklandžiai pasirodo užlaikant pelę, gavus fokuso ar valdomai suaktyvinus.

## Naudojimo pavyzdys

```js
const [setOpen, unmount] = Pop(
  container,
  (trig) => $txt(trig, 'Hover me'),
  (tip) => $txt(tip, 'Tooltip content'),
  'top'
)
```

## Parametrai ir grąžinamosios reikšmės

- `dom`：tvirtinimo pagrindinis mazgas
- `triggerRender(trig)`：tvirtina suveikimo srities turinį ir gali grąžinti valymo funkciją
- `popRender(tip)`：tvirtina burbulo turinį ir gali grąžinti valymo funkciją
- `pos`：iššokimo kryptis; priima `'top'`, `'bottom'`, `'left'`, `'right'`; pagal nutylėjimą – `'top'`
- `cls`：papildoma klasė, pridedama prie šakninio mazgo
- Grąžina `[setOpen, unmount]`: `setOpen(open, extra_cls)` naudojamas valdomam įjungimui ar išjungimui bei papildomoms būsenos klasėms (pvz., `'Done'`), o `unmount()` – išmontavimui ir valymui
