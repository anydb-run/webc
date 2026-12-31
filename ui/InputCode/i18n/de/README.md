# Eingabe des Bestätigungs-Codes und Countdown für erneutes Senden

Führen Sie `webc add InputCode` aus. Eine Komponente bindet zwei Eingabefelder für Konto und Bestätigungs-Code ein und legt dabei zwei Textzeilen fest.

```js
const [[email, code], init, unmount] = InputCode(form, sendCode)
init('E-Mail', 'Bestätigungs-Code', 'Bitte geben Sie den Bestätigungs-Code aus der E-Mail ein')
code.required = true
```

- `InputCode(dom, sendCode, type = 'email')` verwendet standardmäßig E-Mails; das Konto ist ein Pflichtfeld. Bei ungültigem Format wird unterhalb des Kontos eine Meldung angezeigt und das Senden gestoppt. Für SMS-Formulare übergeben Sie `'tel'` und rufen anschließend `init('Handynummer', 'Bestätigungs-Code', 'Bitte geben Sie den Bestätigungs-Code aus der SMS ein')` auf.
- `init(account_label, code_label, hint?)` aktualisiert die beiden Beschriftungen und die Hinweiszeile für den Bestätigungs-Code direkt an Ort und Stelle. Wird der Hinweis weggelassen, wird die vorherige Meldung gelöscht. Beim Sprachwechsel bleiben Eingabewerte, Fokus und Countdown erhalten.
- `sendCode(account, signal)` empfängt einen von führenden und nachfolgenden Leerzeichen bereinigten E-Mail- oder Handynummernstring sowie ein `AbortSignal`. Es kann direkt die Wartezeit in Sekunden zurückgeben oder ein `Promise<number>`. Die Demo gibt standardmäßig `60` zurück, sodass ein erneutes Senden erst nach 60 Sekunden möglich ist. Bei der produktiven Nutzung ist die vom Server zurückgegebene Sekundenzahl maßgeblich.
- Nur positive Zahlen starten den Countdown. Ein Rückgabewert von `0` bedeutet, dass nichts gesendet wurde; bei einem Fehler zeigt die Schaltfläche „Erneut versuchen" an. Während des Sendevorgangs zeigt die Schaltfläche die [Load](https://webc.site/zh/ui/Load)-Animation an; nach erfolgreichem Senden werden „Gesendet" und ein [kreisförmiger Countdown](https://webc.site/zh/ui/Countdown) angezeigt. Beim Darüberfahren, Antippen oder Fokussieren per Tastatur kann die Hinweiszeile für ein erneutes Senden eingesehen werden. Während des Sendevorgangs und des Countdowns ist ein erneutes Senden nicht möglich. Beim Auslagern der Komponente wird die Sendeanfrage abgebrochen.
- Nach erfolgreichem Senden wird das Eingabefeld für den Bestätigungs-Code fokussiert. `code.value` ist ein String, der führende Nullen beibehält. Nach einem Wechsel des Kontos oder einem erfolgreichen Sendevorgang werden der bisherige Bestätigungs-Code und die zugehörige Fehlermeldung gelöscht. Beim Zurückwechseln zum ursprünglichen Konto wird die verbleibende Zeit wiederhergestellt.
- `unmount()` lagert beide Zeilen aus, bricht die Anfrage ab und bereinigt den Bestätigungs-Code, den Timer sowie die Listener.

## Das Formular verfügt bereits über ein Eingabefeld für das Konto

In diesem Beispiel ist `initSender` das von dieser Komponente exportierte `init`.

```js
const mount = initSender(sendCode),
  [code, init, unmount] = mount(form, account)
init('Bestätigungs-Code', 'Bitte geben Sie den Bestätigungs-Code aus der E-Mail ein')
```

`account` ist ein bereits vorhandenes natives Eingabefeld, das vom Formular verwaltet wird. Durch Wiederverwendung desselben `mount` kann der Countdown formularübergreifend erhalten bleiben. Für SMS-Anmeldung, Registrierung und Passwortzurücksetzung werden jeweils eigene Sender erstellt, die unabhängig voneinander zählen.

Bei der Kombination mit [InputPhone](https://webc.site/zh/ui/InputPhone) verwenden Sie `mount(form, phone.input, phone.number)`. Der optionale dritte Parameter ist eine Funktion, die den Kontstring liest; für das Senden, die Prüfung von Kontowechseln und den Countdown wird stets die von ihr zurückgegebene vollständige Nummer verwendet.
