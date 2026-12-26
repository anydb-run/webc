# Faneblad med korte understregninger

Kør `webc add TabLine`. Passer til at skifte mellem flere visninger i samme område, f.eks. »Senest læst« og »Mine favoritter«. Den aktive fane markeres med mørk tekst og en kort understregning. Hvis der skal medfølge et indholdspanel eller valget skal gemmes, kan [Tab](https://webc.site/zh/ui/Tab) bruges.

```js
import TabLine from './ui/TabLine/_.js'

const [init, setVal, unmount] = TabLine(host, ['recent', 'saved'], 'recent', showList)
init('Læsehistorik', ['Senest læst', 'Mine favoritter'])
```

- `TabLine(dom, value_li, active_val, onChange)` monterer fanerne i rækkefølge. Værdierne kan være tal eller strenge. Siden gengiver selv det oprindelige indhold.
- `init(title, label_li)` indstiller fanbladets tilgængelighedsnavn og teksten for hver fane på én gang. Kald funktionen igen, når sproget skiftes, så det valgte element og fokus bevares.
- Skift fane ved at klikke eller trykke på venstre- eller højrepiletast. `Home` og `End` flytter til henholdsvis første og sidste fane. Når den valgte værdi ændres, kaldes `onChange(value, keyboard)` uden behov for returnværdi. `keyboard` angiver, at skiftet skete med piltasterne eller `Home`/`End`, hvilket er praktisk til at gendanne fokus efter en genopbygning af formularen.
- `setVal('saved')` skifter aktivt, mens `setVal('saved', false)` kun synkroniserer valgt status. Kald `unmount()`, når brugeren forlader siden.

[Auth](https://webc.site/zh/ui/Auth) kombinerer denne komponent med [DropChoice](https://webc.site/zh/ui/DropChoice). Mobiladgangskode og login via SMS deler én fane, mens rullemenuen markerer den aktuelle metode.
