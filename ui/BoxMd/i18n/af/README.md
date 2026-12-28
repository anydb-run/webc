# Lees Markdown in 'n pop-upvenster

Voer `webc add BoxMd` uit om gebruikersooreenkomste, hulpdokumentasie en inligtingsblaaie weer te gee. Oordra die adres van die Markdown-lêer wanneer jy dit aanroep.

```js
import BoxMd from './ui/BoxMd/_.js'

await BoxMd('/legal/$LANG/terms.md')
```

`BoxMd(url, dom?)` hergebruik [Box](https://webc.site/zh/ui/Box) en [Md](https://webc.site/zh/ui/Md). Dit word standaard aan die bladsy se wortelknooppunt gekoppel; wanneer dit gesluit word, word die oorspronklike fokus herstel, en `await BoxMd(url)` lewer `false`. Die pop-upvenster is slegs vir leesdoeleindes; sluiting lewer nie 'n toestemmingsrekord nie.

- Die komponent gebruik 'n `GET`-versoek om die dokumentadres op te haal; wanneer die bediener suksesvol is, word die Markdown-tekst direk teruggegee. Die komponent lees die liggaam deur `Response.text()`; netwerkprobleme of nie-2xx-antwoorde toon 'n herprobeerknoppie.
- `$LANG` in die adres word met die huidige taal vervang, byvoorbeeld `/legal/zh/terms.md`. Wanneer die taal binne die pop-upvenster verander, word die inhoud herlaai en die vorige versoek gekanselleer.
- Die eerste reël se hoofopskrif word bo die liggaam vertoon. Relatiewe skakels en prente gebruik die dokument se gids as verwysingspunt.
- Die pop-upvenster beslaan hoogstens 76% van die skermhoogte, en die rolbare liggaamsarea hoogstens 68%. Kort dokumente trek saam volgens hul inhoud; lang dokumente word deur die virtuele rolbalk van [Scroll](https://webc.site/zh/ui/Scroll) gerol en ondersteun sleepbewegings, die muiswiel en aanraking.
- Wanneer die pop-upvenster oopgemaak word, word [Load](https://webc.site/zh/ui/Load) onmiddellik vertoon, terwyl die dokument aangevra en die komponente na behoefte gelaai, gerender en gerol word. Indien laai misluk, kan dit herprobeerd word. Druk `Esc` sluit slegs die boonste pop-upvenster. Vir handmatige sluiting, gebruik die benoemde uitvoer `mdDialog(url, dom?)`, wat `[result, close]` teruggee. Roep `close()` aan om die pop-upvenster te sluit, en gebruik `await result` om te wag totdat die pop-upvenster voltooi is.
