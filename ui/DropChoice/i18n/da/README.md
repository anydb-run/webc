# Pilstyret dropdown-menu med enkeltvalg

Kør `webc add DropChoice`. Velegnet til at skifte en tilstand ved en fast titel. Det aktuelle element vises med blå tekst og en SVG-pil til venstre, og når menuen åbnes igen, falder fokus på det aktuelle element.

```js
import DropChoice from './ui/DropChoice/_.js'

const [init, unmount] = DropChoice(tab, [byPassword, bySms])
init('Mobillogin', ['Adgangskodelogin', 'SMS-login'], 0)
```

- `DropChoice(dom, pick_li, cls?)` modtager optionscallbackerne i rækkefølge, og standardstilen for den udløsende knap er `BtnIco`.
- `init(title, label_li, index?)` indstiller skærmoplæsningsnavnet, optionsteksterne og det valgte indeks, som begynder ved nul. Ved første indlæsning vælges den første option som standard. Ved sprogskift kan indekset udelades for at bevare valget.
- Efter valget lukkes menuen, og den tilhørende callback kaldes. Pil op og pil ned flytter fokus, og Esc annullerer. `unmount()` fjerner knappen, panelet og lytterne.
- Til engangsoperationer anvendes [DropMenu](https://webc.site/zh/ui/DropMenu), og til ikonraster anvendes [DropGrid](https://webc.site/zh/ui/DropGrid).
