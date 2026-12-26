# Wörterbücher bei Bedarf laden, Komponenten beim Sprachwechsel an Ort und Stelle aktualisieren

Komponenten abonnieren Texte über `$i18n`. Mehrere Komponenten teilen sich die aktuelle Sprache; gleichursprüngliche Tabs werden über `BroadcastChannel` synchronisiert. Wenn eine Sprachauswahlschaltfläche benötigt wird, zusammen mit [I18n](../../../I18n/i18n/zh/README.md) verwenden.

## Sprache wechseln

WebC-Websites und eigenständige Vorschauen werden automatisch initialisiert. Wenn Sie eine Anwendung selbst zusammenstellen, legen Sie die Sprachliste und die Quellsprache vor dem Mounten der Komponenten fest. Wird der dritte Parameter weggelassen, erkennt `init` die Anfangssprache automatisch.

```js
const lang_li = ['zh', 'en']
const unLang = init(lang_li, 'zh')
const un = onLang((lang) => {
  document.documentElement.lang = lang
})
setLang('en')
```

- Beim Beenden der Anwendung zuerst `un()` aufrufen, um das eigene Abonnement zu kündigen, dann `unLang()` aufrufen, um den tabübergreifenden Kanal zu schließen, den Cache zu leeren und die Wörterbuchbindung zu beenden. Nach erneuter Initialisierung schließt die alte Bereinigungsfunktion nicht die neue Instanz.
- `init(lang_li, source, initial?)`: Legt die Liste der verfügbaren Sprachen und die Quellsprache fest; wird `initial` weggelassen, wird automatisch erkannt; gibt eine Bereinigungsfunktion zurück. Ein Aufruf ohne Parameter stoppt das Lauschen, schließt den Kanal und leert den Cache.
- `LANG` und `LANG_LI` sind jeweils die aktuelle Sprache und die Liste der verfügbaren Sprachen.
- `langDetect(lang_li, source, candidate?)` gleicht nacheinander die angegebene Sprache, den lokalen Speicher und die Browsereinstellungen ab und fällt schließlich auf die Quellsprache oder das erste Element der Liste zurück.
- `onLang(fn)` ruft einmal sofort auf, wenn bereits eine Sprache vorhanden ist. Beim Unmounten die zurückgegebene `un()` aufrufen.
- `setLang(code)` aktualisiert die aktuelle Sprache und benachrichtigt die Abonnenten. Das erneute Setzen derselben Sprache löst keine Aktualisierung aus.

## Komponententexte

```js
const un = $i18n((copy, failed) => {
  $txt(tip, has_error ? failed : copy)
})
```

`$i18n` erfordert die Verarbeitung durch den WebC-Compiler. Die Callback-Parameter entsprechen den Schlüsseln von `_.nt` in der Quellsprache der Komponente. Beim Unmounten `un()` aufrufen. Zur Laufzeit werden alte Anfragen ignoriert, die vor dem Sprachwechsel oder erst nach dem Unmounten zurückgegeben werden. Wenn die aktuelle Anfrage fehlschlägt, bleiben die bereits angezeigten Texte erhalten, der Fehler wird in die Konsole ausgegeben und der fehlgeschlagene Cache gelöscht. Beim nächsten Laden dieser Sprache kann erneut angefragt werden. Direkt installierte oder vom CDN importierte Komponenten sind bereits kompiliert.

## Lademethoden

- Für die gesamte Website `setPacks(prefix, hash_li)` verwenden; die Reihenfolge von `hash_li` entspricht der Sprachliste. `setProdLoad(load)` registriert einen benutzerdefinierten Loader; `load(code)` gibt ein Promise zurück, das zu einem zweidimensionalen Array aufgelöst wird, das nach Komponentennummern angeordnet ist, wobei die Einträge jeder Komponente in Kompilierungsreihenfolge angeordnet sind. Eine erneute Registrierung leert den Cache der Sprachpakete der gesamten Website.
- `langWait(code)` lädt die Sprachpakete der gesamten Website vor. Es liest den Cache gemäß dem Sprachanpassungsergebnis und wirft bei einem Ladefehler einen Fehler. Im Entwicklungsmodus wird `devWait(comp_key, code)` aus `$i18n/dev.js` importiert, um das Wörterbuch einer einzelnen Komponente vorzuladen.
- `i18nReg(comp_id, apply)` abonniert das Wörterbuch der gesamten Website, `i18nComp(meta_url, source, lang_li, base_rel, apply)` abonniert das Wörterbuch einer eigenständigen Komponente, `i18nDemo(source, lang_li, prefix, hash_li, apply)` abonniert das Wörterbuch der Online-Demo. Alle drei geben eine Bereinigungsfunktion zurück; `apply` erhält das entsprechende Eintragsarray oder -objekt der Komponente.
- `@webc.site/ui/$i18n/dev.js` exportiert außerdem `i18nDev(key, apply)`, `i18nDevDrop(key)`, `devWait(key, code)` und `devWatch(path, refresh = i18nDevDrop)`. `devWatch` gibt eine Stoppfunktion zurück und schließt den Ereignisstream automatisch, wenn die Seite ausgeblendet wird. Der Komponentenquellcode verwendet einheitlich `$i18n`; der Entwicklungscompiler wählt automatisch den Entwicklungseinstieg, während die Download- und CDN-Versionen keine Hot-Update-Logik enthalten.
