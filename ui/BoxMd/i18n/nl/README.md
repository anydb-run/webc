# Markdown lezen in een pop-upvenster

Voer `webc add BoxMd` uit om gebruikersovereenkomsten, helpdocumentatie en instructiepagina's weer te geven. Geef bij het aanroepen het adres van het Markdown-bestand door.

```js
import BoxMd from './ui/BoxMd/_.js'

await BoxMd('/legal/$LANG/terms.md')
```

`BoxMd(url, dom?)` hergebruikt [Box](https://webc.site/zh/ui/Box) en [Md](https://webc.site/zh/ui/Md). Standaard wordt het component aan de rootnode van de pagina gekoppeld. Bij het sluiten wordt de oorspronkelijke focus hersteld. `await BoxMd(url)` levert `false` op. Het pop-upvenster is uitsluitend bedoeld voor het lezen; bij sluiten wordt geen akkoordregistratie opgeslagen.

- De component vraagt het documentadres op met een `GET`-verzoek. Bij een geslaagde serverrespons wordt de Markdown-tekst direct geretourneerd. De component leest de hoofdtekst via `Response.text()`; bij netwerkproblemen of een respons die geen 2xx is, wordt een knop voor herhaling weergegeven.
- `$LANG` in het adres wordt vervangen door de huidige taal, bijvoorbeeld `/legal/zh/terms.md`. Bij het wisselen van taal binnen het pop-upvenster wordt de inhoud opnieuw geladen en wordt het eerdere verzoek afgebroken.
- De eerste regel van het document, een titel op niveau 1, wordt boven de hoofdtekst weergegeven. Relatieve links en afbeeldingen zijn gebaseerd op de mapstructuur van het document.
- Het pop-upvenster beslaat maximaal 76% van de viewport-hoogte; het scrollbare gedeelte van de hoofdtekst maximaal 68%. Korte documenten passen zich aan de inhoud aan, terwijl lange documenten via de virtuele scrollbalk van [Scroll](https://webc.site/zh/ui/Scroll) kunnen worden gescrold. Slepen, muiswiel en aanraking worden ondersteund.
- Bij het openen van het pop-upvenster wordt onmiddellijk [Load](https://webc.site/zh/ui/Load) weergegeven, terwijl het document wordt opgevraagd en de render- en scrollcomponenten bij gebruik worden geladen. Bij een mislukte lading kan opnieuw worden geprobeerd. Met `Esc` wordt uitsluitend het bovenste pop-upvenster gesloten. Voor handmatig sluiten wordt de benoemde export `mdDialog(url, dom?)` gebruikt, die `[result, close]` retourneert. Roep `close()` aan om het pop-upvenster te sluiten; `await result` wacht tot het venster is afgesloten.
