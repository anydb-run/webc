# Dialogoan irakurri Markdowna

Exekutu `webc add BoxMd` erabiltzaile akordioak, laguntza-dokumentuak eta azalpen-orriak erakusteko. Deitzean, bidali Markdown fitxategiaren helbidea.

```js
import BoxMd from './ui/BoxMd/_.js'

await BoxMd('/legal/$LANG/terms.md')
```

`BoxMd(url, dom?)` [Box](https://webc.site/zh/ui/Box) eta [Md](https://webc.site/zh/ui/Md) birkontsumitzen ditu. Lehenetsiz, orriaren erro-nodoari lotzen da; ixtean, jatorrizko fokua berreskuratzen da, eta `await BoxMd(url)`-k `false` itzultzen du. Dialogoa irakurtzeko baino ez da erabiltzen, eta ixteak ez du onartu-erregistrorik bidaltzen.

- Osagaiak `GET` eskaera egiten du dokumentuaren helbidera; zerbitzariak arrakastaz erantzunez gero, Markdown testua zuzenean itzultzen du. Osagaiak `Response.text()` bidez irakurtzen du gorputza; sareko akatsak edo 2xx ez diren erantzunak gertatuz gero, berriz saiatzeko botoia erakusten da.
- Helbideko `$LANG` gaur egungo hizkuntzaz ordezkatzen da, adibidez, `/legal/zh/terms.md`. Dialogoan hizkuntza aldatzean, berriz kargatzen da, eta aurreko eskaerak bertan behera geratzen da.
- Dokumentuaren lehen lerroko lehen mailako izenburua gorputzaren gainean erakusten da. Esteka erlatiboak eta irudiak dokumentuaren direktorioa erreferentziatzat hartzen dute.
- Dialogoak ikus-eremuaren altueraren gehienez %76 hartzen du; gorputzaren iristeko eremuak, berriz, gehienez %68. Dokumentu laburrek bere edukira egokitzen dute tamaina; dokumentu luzeak, aldiz, [Scroll](https://webc.site/zh/ui/Scroll) osagaiaren iristeko barraren bidez irristatzen dira, eta arrastatzea, gurpilaren bidezko iristea eta ukitua onartzen du.
- Dialogoa irekitzean, [Load](https://webc.site/zh/ui/Load) berehala erakusten da; aldi berean, dokumentua eskatzen da eta, behar den moduan, errendatze eta iristeko osagaiak kargatzen dira. Kargatzeak huts eginez gero, berriz saia daiteke. `Esc` sakatzean, goiko mailako dialogoa baino ez da ixten. Eskuz ixteko, erabili esportazio izendatua `mdDialog(url, dom?)`; `[result, close]` itzultzen du. Deitu `close()`-ri dialogoa ixteko, eta `await result`-ri dialoguaren amaiera zain uzteko.
