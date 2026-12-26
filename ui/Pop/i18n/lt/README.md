# Lengvas stiklinės būsenos iššokančių burbulų pranešimų komponentas

Įspėjimo burbulą galima padėti virš, po, kairėje arba dešinėje nuo sukeliančio elemento. Jis rodomas užvedus pelę arba fokusavus klaviatūra, o paslėpti galima paspaudus pelę ir pasitraukus. Jei reikia išlaikyti burbulą matomą arba sąveikauti su jo turiniu, iškvieskite `setOpen(true)`, o pasibaigus – `setOpen(false)`, kad atšauktumėte fiksavimą.

## Svarbūs integracijos aspektai

Reikia dviejų atvaizdavimo funkcijų, kurios atskirai kuria suveikimo sritį ir įspėjimo burbulo turinį. Abi gali grąžinti valymo funkciją. Valdant rankiniu būdu, `setOpen(true, cls)` atidaro burbulą ir prideda būsenos stilius, `setOpen(false)` jį užveria, o `unmount()` atlaisvina abi sritis.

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
- `pos` – iššokimo kryptis; palaikomos reikšmės `'top'`, `'bottom'`, `'left'` ir `'right'`, numatytoji – `'top'`. Nurodžius `'start'` arba `'end'`, burbulas automatiškai persikelia į kitą pusę pagal puslapio rašymo kryptį.
- `cls`：papildoma klasė, pridedama prie šakninio mazgo
- Grąžina `[setOpen, unmount]`: `setOpen(open, extra_cls)` naudojamas valdomam įjungimui ar išjungimui bei papildomoms būsenos klasėms (pvz., `'Done'`), o `unmount()` – išmontavimui ir valymui
