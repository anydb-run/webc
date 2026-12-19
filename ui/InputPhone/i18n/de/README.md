# Suchbares Eingabefeld für Handynummern nach Länder- oder Regionsvorwahl

Mit [SelectSearch](https://webc.site/zh/ui/SelectSearch) nach Vorwahl, Regionsname in der aktuellen Sprache, englischem Namen oder zweistelligem Ländercode filtern. Mit den Pfeiltasten nach oben/unten auswählen, mit Enter bestätigen, mit Esc abbrechen. Alternativ kann eine vollständige Nummer mit Pluszeichen in das Handynummernfeld eingefügt werden.

```js
const phone = InputPhone(form)
phone.init('Handynummer')
phone.setName('checkout')
```

```js
const { input, init, number, selection, unmount } = InputPhone(
  form, '+14165550123', 'CA+1'
)
init('Handynummer', '4165550123')
input.required = true
// Send number() when the form is submitted.
```

- Der dritte Parameter von `InputPhone(dom, value = '', selected = '')` gibt Region und Vorwahl an. Als Anfangswert ist eine lokale Nummer oder eine vollständige Nummer mit führendem + möglich; vollständige Nummern werden nach der längsten Vorwahl aufgeteilt.
- `init(label, hint?)` aktualisiert das Handynummernetikett und den Hinweis an Ort und Stelle. Beim Wechsel der UI-Sprache wird der Regionsname über `Intl.DisplayNames` des Browsers aktualisiert.
- `input` ist das Eingabefeld für die lokale Nummer. Auch ein Wechsel der Vorwahl löst ein `input`-Ereignis in diesem Feld aus.
- `number()` liefert eine Nummernzeichenkette mit Pluszeichen und Vorwahl, wobei Leerzeichen, Klammern und Bindestriche entfernt und führende Nullen beibehalten werden. Ist die Vorwahl ungültig, die lokale Nummer leer, enthält sie Nicht-Ziffern oder überschreitet die Gesamtzahl 15 Ziffern, wird eine leere Zeichenkette zurückgegeben. Nummernregeln der jeweiligen Region werden vom Geschäftsbereich validiert.
- `selection()` gibt eine Optionskennung aus, die aus Ländercode und Vorwahl besteht, z. B. `CA+1`. Wird dieser Wert beim erneuten Mounten übergeben, lassen sich Regionen mit gemeinsamer Vorwahl unterscheiden.
- `preference()` gibt die ausgewählte Regionskennung zurück; bei automatischer Ableitung wird eine leere Zeichenkette zurückgegeben. Wird dieser Wert beim erneuten Mounten übergeben, bleibt das automatische Zuweisungsverhalten erhalten.
- `unmount()` schließt das Dropdown, löst die Speicherbindung auf und entfernt Knoten, Listener sowie Sprach-Abonnements.

## Standardvorwahl und lokale Speicherung

Wird keine Anfangsnummer und keine Region angegeben, wird zuerst ein gleichnamiger Datensatz gelesen. Fehlt dieser, wird die aktuelle Sprache `LANG` von [$i18n](https://webc.site/zh/ui/$i18n) über [country](https://webc.site/zh/ui/country) verwendet, um die gebräuchliche Region abzuleiten. Beispielsweise wird für `zh` die Vorwahl +86, für `zh-TW` +886 und für `ja` +81 gewählt. Liegt die Region nicht in der SMS-Liste, wird +86 verwendet. Nur leere, nicht bearbeitete Eingabefelder übernehmen beim Sprachwechsel die Standardvorwahl.

Standardmäßig werden keine Daten aus dem lokalen Speicher gelesen oder dorthin geschrieben. Nach Aufruf von `setName('checkout')` lautet der `name` des Eingabefelds `checkout`. Über [storeBind](https://webc.site/zh/ui/storeBind) werden die zuletzt eingegebene Region, Vorwahl und lokale Nummer unter `webc:phone:checkout` gespeichert. Instanzen mit demselben Namen werden auf derselben Seite sowie in gleichursprünglichen Tabs synchronisiert. Unabhängige Felder wie Empfänger und Kontakte sollten unterschiedliche Namen verwenden.

Beim Leeren der Nummer bleibt die Vorwahl erhalten. `setName('')` stoppt die Synchronisation, behält aber den aktuellen Wert und vorhandene Datensätze bei. Die Nummern werden im Klartext im Browser gespeichert; bei gemeinsam genutzten Geräten sollte diese Funktion nur mit Vorsicht aktiviert werden.

## Herkunft der Vorwahlen

Die Vorwahlen basieren auf den [internationalen Telefoncodes von Alibaba Cloud](https://help.aliyun.com/zh/sms/product-overview/dialing-codes) und werden durch die [Liste der SMS-Zielgebiete](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland) ergänzt, insbesondere um die Vorwahl +599 für die Niederländischen Karibikinseln ([PDF](https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-OB.1190-2020-OAS-PDF-E.pdf#page=26)). Die Liste wird lokal gespeichert; der tatsächlich verfügbare Sendebereich richtet sich nach der Aktivierung des SMS-Dienstes.
