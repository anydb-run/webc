# Flüssigglas-Eingabefeld mit schwebenden Labels

Ein rein mit CSS umgesetztes Eingabefeld mit schwebenden Labels: Ohne Eingabe ist das Label zentriert und dient als Platzhalterhinweis; bei Fokus oder vorhandenen Inhalten wird es sanft verkleinert und nach oben geschoben. Zusätzlich wird eine leichtgewichtige Mounting-Funktion bereitgestellt, die beim Sprachwechsel Labels und Hinweise an Ort und Stelle aktualisiert, ohne Eingabeinhalte oder Fokus zu verlieren.

## Anwendungsbeispiel

```js
const [in_email, setEmail, un_email] = Input(form, '', 'email'),
  [in_pass, setPass, un_pass] = Input(form, '', 'password'),
  [in_url, setUrl, un_url] = Input(form, DEFAULT_URL, 'url', 'Sm Mono'),
  un_t = $i18n((email, pass, pass_hint, verify_url) => {
    setEmail(email)
    setPass(pass, pass_hint(8))
    setUrl(verify_url)
  })
```

Auch in statischen HTML-Seiten kann die folgende Struktur direkt geschrieben werden, um die reinen CSS-Stile wiederzuverwenden:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span>Email</span>
</label>
```

## Schnittstellen und Parameter

- `Input(dom, val = '', type = 'text', cls = '')`: Mountet ein `<label class="Input">` in `dom` und gibt `[ipt, set, unmount]` zurück.
- `ipt`: Das native `<input>`-Element; `.value` kann direkt gelesen oder geschrieben werden, und `.disabled = true` kann gesetzt werden.
- `set(label, hint?)`: Aktualisiert den schwebenden Label-Text an Ort und Stelle; bei Übergeben von `hint` wird gleichzeitig der sekundäre Fokus-Hinweis aktualisiert (wenn nicht übergeben oder leer, wird automatisch `' '` beibehalten, um den CSS-Zustandswechsel auszulösen).
- `unmount()`: Entfernt das Node-Element und bereinigt alle Ressourcen.

## Stilklassen und Zustandsbeschreibungen

- `.Input`: Standardmäßig `52px` hohes Flüssigglas-Eingabefeld mit schwebendem Label; unterstützt RTL-logische Positionierung sowie einen Fokus-Lichtkreis beim Schweben.
- `.Input.Sm`: Kompakte Variante mit `42px` Höhe und `10px` abgerundeten Ecken, geeignet für Werkzeugleisten und kombinierte Formularzeilen.
- `.Input.Mono`: Wechselt den Eingabetext zur monospaced Schriftart `--font-mono`, während das Label weiterhin eine reguläre serifenlose Schrift beibehält.
- `.Input.Err`: Zustand bei Fehlerprüfung; Rahmen, Fokus-Lichtkreis, Cursor und schwebendes Label werden einheitlich auf Warnrot umgestellt.
- `input:disabled`: Zeigt automatisch einen durchscheinenden grauen Hintergrund im deaktivierte Zustand und einen deaktivierten Cursor an.
