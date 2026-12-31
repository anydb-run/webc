# Kort understreket fanelinje

Kjør `webc add TabLine`. Passer for å veksle mellom flere visninger i samme område, for eksempel «Sist lest» og «Mine favoritter». Den aktive fanen markeres med mørk tekst og en kort understrekning. Hvis du trenger et innebygd innholdspanel eller vil lagre valget, kan du bruke [Tab](https://webc.site/zh/ui/Tab).

```js
import TabLine from './ui/TabLine/_.js'

const [init, setVal, unmount] = TabLine(host, ['recent', 'saved'], 'recent', showList)
init('Leserhistorikk', ['Sist lest', 'Mine favoritter'])
```

- `TabLine(dom, value_li, active_val, onChange)` monterer fanene i rekkefølge. Verdiene kan være tall eller strenger. Siden må selv rendere det opprinnelige innholdet.
- `init(title, label_li)` angir tilgjengelighetsnavnet og tekstene for alle fanene på én gang. Kall funksjonen igjen når språket endres, så bevares valget og fokus.
- Veksle mellom faner ved å klikke eller trykke på venstre- og høyrepil. `Home` og `End` flytter til henholdsvis første og siste fane. Når den valgte verdien endres, kalles `onChange(value, keyboard)`. Ingen returverdi kreves. `keyboard` angir at vekslingen skjedde med piltastene eller `Home`/`End`, noe som er nyttig for å gjenopprette fokus etter at skjemaet er bygget på nytt.
- `setVal('saved')` veksler aktivt, mens `setVal('saved', false)` bare synkroniserer valgt tilstand. Kall `unmount()` når du forlater siden.

[Auth](https://webc.site/zh/ui/Auth) kombinerer denne komponenten med [DropChoice](https://webc.site/zh/ui/DropChoice). Passord- og SMS-innlogging deler én fane, mens rullegardinmenyen markerer den aktuelle innloggingsmåten.
