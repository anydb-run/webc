# Externe Links in der Leiste

Kodierungsplattformen, Social-Media-Konten oder andere externe Links können in einem Button zusammengefasst werden. Jeder Link öffnet sich in einem neuen Tab; über das Kontextmenü des Browsers lässt sich die Adresse ebenfalls kopieren.

```js
const [init, unmount] = LinkMenu(nav, [
  ['github', 'https://github.com/anydb-run/webc'],
  ['atomgit', 'https://atomgit.com/anydb/webc']
])
```

- `LinkMenu(dom, link_li)` zeigt die Links in der übergebenen Reihenfolge an. Jeder Eintrag hat die Form `[Schlüsselname, Adresse]`. Bitte übergeben Sie ausschließlich vertrauenswürdige HTTP- oder HTTPS-Adressen.
- Bei einer leeren Liste wird kein Button angezeigt. Besteht die Liste nur aus einem Eintrag, öffnet ein Klick auf das Symbol den Link direkt. Bei mehreren Einträgen wird das Menü per Klick auf den Button oder mit den Pfeiltasten oben/unten aufgeklappt, die Auswahl erfolgt mit den Pfeiltasten, das Öffnen mit der Eingabetaste. Mit Esc wird das Menü geschlossen und der Fokus zurück auf den Button gesetzt.
- Für `github` und `atomgit` sind Symbole und Plattformnamen vordefinert. Bei anderen Schlüsseln werden standardmäßig ein Link-Symbol und der Schlüsselname angezeigt. Der Schlüsselname dient zugleich als CSS-Klasse des Links. Über `:is(.LinkMenu.bsky, .LinkMenu .bsky)` kann z. B. `--link-icon: url('./svg/bsky.svg')` gesetzt werden.
- Im `$i18n`-Callback kann `init(Menüname, Liste der Linknamen)` aufgerufen werden, um die Namen in der ursprünglichen Reihenfolge zu aktualisieren und den Fokus beizubehalten. Wird die Namensliste weggelassen, greifen die Standardnamen. Bei nur einem Link wird der erste Eintrag der Liste als Buttonname verwendet.
- `unmount()` klappt das Menü zu und entfernt die Knoten sowie die Event-Listener. Der Aufruf ist beliebig oft wiederholbar.
