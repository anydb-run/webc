# ’n Vasgehekte sypaneel waarvan die posisie en hoogte met die boonste navigasie aangepas word

Voeg `.DocRail` by die sypaneel en plaas dit langs die hoofinhoud. Wanneer die bladsy afrol, bly die sypaneel onder die navigasie; as die inhoud te lank is, kan dit onafhanklik afrol.

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- Gebruik die [Scroll](https://webc.site/zh/ui/Scroll)-rollys vir dokumentnavigasie, artikelinhoudsopgawes en blogtydlyne, terwyl die opskrif en filterbalk bo-aan bly. Wanneer die lys langer as die beskikbare hoogte is, kan jy rol of die wyser na die glystreek beweeg om die rolbalk te sien. Wanneer jy na ’n ander artikel oorskakel, rol die huidige item binne die sigbare gebied.
- `--nav-top` beheer die vasgehekte posisie en reserveer standaard 82px.
- `--rail-gap` beheer die onderkant-afstand en reserveer standaard 20px. Die maksimum hoogte word met hierdie twee afstande van `100dvh` afgetrek.
- [Menu](https://webc.site/zh/ui/Menu) en [Timeline](https://webc.site/zh/ui/Timeline) bevat reeds die sypaneelstyl. Vir ’n meervak-uitleg kan dit saam met [DocGrid](https://webc.site/zh/ui/DocGrid) gebruik word.
