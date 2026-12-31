# Läs Markdown i en popup

Kör `webc add BoxMd` för att visa användaravtal, hjälpdokumentation och informationssidor. Skicka med adressen till Markdown-filen vid anrop.

```js
import BoxMd from './ui/BoxMd/_.js'

await BoxMd('/legal/$LANG/terms.md')
```

`BoxMd(url, dom?)` återanvänder [Box](https://webc.site/zh/ui/Box) och [Md](https://webc.site/zh/ui/Md). Monteras som standard på sidans rotnod. Vid stängning återställs det ursprungliga fokusläget, och `await BoxMd(url)` returnerar `false`. Poppen är endast avsedd för läsning, och stängning skickar inget godkännandelogg.

- Komponenten använder en `GET`-förfrågan för att hämta dokumentets adress. Om servern svarar framgångsrikt returneras Markdown-texten direkt. Komponenten läser brödtexten via `Response.text()`. Vid nätverksfel eller svar som inte är 2xx visas en knapp för att försöka igen.
- `$LANG` i adressen ersätts med det aktuella språket, till exempel `/legal/zh/terms.md`. När språket byts i poppen laddas den om, och den gamla förfrågan avbryts.
- Dokumentets första rubrik på nivå 1 visas ovanför brödtexten. Relativa länkar och bilder baseras på dokumentets katalog.
- Poppen upptar högst 76 % av viewportens höjd, och rullningsområdet för brödtexten högst 68 %. Korta dokument anpassas efter innehållet, medan långa dokument rullas med den virtuella rullningslisten från [Scroll](https://webc.site/zh/ui/Scroll), som stöder dragning, scrollhjul och touch.
- När poppen öppnas visas [Load](https://webc.site/zh/ui/Load) omedelbart, samtidigt som dokumentet efterfrågas och komponenter för rendering och rullning laddas vid behov. Vid misslyckad laddning kan du försöka igen. `Esc` stänger endast den översta poppen. För manuell stängning används den namngivna exporten `mdDialog(url, dom?)`, som returnerar `[result, close]`. Anrop av `close()` stänger poppen, och `await result` väntar tills poppen är avslutad.
