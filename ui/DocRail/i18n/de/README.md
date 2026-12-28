# Fixierte Seitenleiste, die Position und Höhe an die obere Navigation anpasst

Fügen Sie der Seitenleiste `.DocRail` hinzu, um sie neben dem Hauptinhalt anzuzeigen. Beim Scrollen der Seite bleibt die Seitenleiste unterhalb der Navigation fixiert; bei zu langem Inhalt kann sie unabhängig gescrollt werden.

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- `--nav-top` steuert die Fixierposition und reserviert standardmäßig 82 px.
- `--rail-gap` steuert den unteren Abstand und reserviert standardmäßig 20 px. Die maximale Höhe wird um diese beiden Abstände von `100dvh` abgezogen.
- [Menu](https://webc.site/zh/ui/Menu) und [Timeline](https://webc.site/zh/ui/Timeline) enthalten bereits die Stile für die Seitenleiste. Mehrspaltige Layouts können in Kombination mit [DocGrid](https://webc.site/zh/ui/DocGrid) verwendet werden.
