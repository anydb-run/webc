# Felt med kort strek under fanene

Køyr `webc add TabLine`. Passar godt til å byta mellom fleire visingar i same område, til dømes «Sist lese» og «Mine favorittar». Den aktive fanen blir markert med mørk tekst og ei kort strek under. Dersom du treng eit eige innhaldspanel eller vil lagre valet, kan du bruke [Tab](https://webc.site/zh/ui/Tab).

```js
import TabLine from './ui/TabLine/_.js'

const [init, setVal, unmount] = TabLine(host, ['recent', 'saved'], 'recent', showList)
init('Lesefortekning', ['Sist lese', 'Mine favorittar'])
```

- `TabLine(dom, value_li, active_val, onChange)` monterer fanene i rekkjefølgje, og verdiane kan vere tal eller strengar. Sida må sjølv rendera det opphavlege innhaldet.
- `init(title, label_li)` set tilgjengelegheitsnamnet til fanebaren og teksten for kvar fane på éin gong. Kall funksjonen på nytt når språket blir bytt, så blir det valde elementet og fokuset haldne att.
- Byt fane ved å klikka eller trykka på venstre- og høgre piltastane. `Home` og `End` fører til den første og siste fanen. Når den valde verdien endrar seg, blir `onChange(value, keyboard)` kalla, utan at det trengs noko returverdi. `keyboard` viser at byttet skjedde med piltastane eller tastane for første og siste fane, noko som er nyttig for å gjenoppretta fokuset etter at skjemaet er bygd på nytt.
- `setVal('saved')` byter aktivt, medan `setVal('saved', false)` berre synkroniserer valstatusen. Kall `unmount()` når brukaren forlèt sida.

[Auth](https://webc.site/zh/ui/Auth) kombinerer denne komponenten med [DropChoice](https://webc.site/zh/ui/DropChoice). Passord- og SMS-innlogging på mobil deler éin fane, medan rullegardinmenyen markerer den gjeldande innloggingsmåten.
