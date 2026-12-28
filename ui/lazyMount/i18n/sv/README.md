# Asynkron modulmontering och återförsöksomponent

Visa [Load](../Load/) omedelbart vid laddning, visa en knapp för att försöka igen vid misslyckande. Efter avinstallation ignoreras försenade resultat.

## Viktiga punkter för integration

De obligatoriska parametrarna är vården och `loader(signal)`. Laddaren returnerar en modul, och modulens standardfunktion tar emot vården och kan returnera en avinstalleringsfunktion. Den valfria `onReady()` anropas efter lyckad laddning eller efter att knappen för att försöka igen har visats. `errTextGet()` tillhandahåller text för återförsök. När avinstalleringsfunktionen har anropats, monteras inte längre försenade moduler.

## Användningsexempel

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Laddning misslyckades, klicka för att försöka igen'
)
```

## Parametrar och returvärden

- `host`: monteringsbehållarens nod
- `loader`: modulbelastningsfunktion som returnerar ett Promise `() => import(...)`, måste ha standardexport `(dom) => unmount`
- `onReady`: valfri slutförandecallback (anropas efter lyckad montering eller rendering av återförsök-knappen)
- `errTextGet`: valfri funktion för att läsa felmeddelande `() => string`
- Returnerar en `unmount()`-rengöringsfunktion som avbryter pågående laddningar och avmonterar redan monterade undervyer

## Ladda modul och data samtidigt

`lazyView(host, load, render, failed?, onReady?, target?)` visar ett vänteläge i en dedikerad behållare. Vid varje försök skickas en ny `AbortSignal` till `load`. Vid framgång anropas `render(result)`, som kan returnera en städningsfunktion. För att anpassa knappen för att försöka igen, skicka in `failed(button, host)`. `target` anger noden som markeras som upptagen.

Om `lazyDialog(card, load, render, failed?)` anropas i [Box](../Box/):s renderingsåterkallelse, fokuseras popupfönstret omedelbart och `aria-busy` sätts. Överlämna den returnerade städningsfunktionen till popupfönstret så att förfrågan kan avbrytas vid stängning.

```js
const close = Box((card) =>
  lazyDialog(
    card,
    (signal) => Promise.all([import('./detail.js'), readDetail(signal)]),
    ([{ default: detail }, data]) => detail(card, data)
  )
)
```
