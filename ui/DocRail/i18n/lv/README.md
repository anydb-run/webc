# Piesūcošs sānu panelis, kura pozīciju un augstumu regulē augšējā navigācija

Sānu panelim pievienojiet klasi `.DocRail`, lai tas atrastos blakus pamattekstam. Lappuses ritināšanas laikā sānu panelis paliek fiksēts zem navigācijas, un, ja satura ir par daudz, to var ritināt neatkarīgi.

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- `--nav-top` kontrolē piesūkšanas pozīciju, noklusējumā rezervējot 82px.
- `--rail-gap` kontrolē apakšējo atstarpi, noklusējumā rezervējot 20px. Maksimālais augstums tiek samazināts par šiem abiem attālumiem no `100dvh`.
- [Menu](https://webc.site/zh/ui/Menu) un [Timeline](https://webc.site/zh/ui/Timeline) jau ietver sānu paneļa stilus. Vairāku kolonnu izkārtojumam var izmantot [DocGrid](https://webc.site/zh/ui/DocGrid).
