# Anmelden, Registrieren und zwischen mehreren Konten wechseln

Führen Sie `webc add Auth` aus. Falls eine integrierte Einstellungsseite benötigt wird, führen Sie zusätzlich `webc add UserConf` aus. Binden Sie zunächst die Schnittstelle zur Kontoverwaltung ein und wählen Sie anschließend, welche Anmeldeoptionen freigegeben werden sollen. E-Mail, Handypasswort, SMS und Drittanbieter-Autorisierung können unabhängig voneinander aktiviert werden.

Der Kontostatus kann separat abonniert werden. Formular und Kontoliste werden erst geladen, wenn das Anmeldefenster geöffnet oder eine eingebettete Ansicht eingebunden wird. Während des Ladevorgangs wird `Load` angezeigt. Nach dem Schließen des Pop-ups werden verspätet geladene Module nicht mehr eingebunden.

## Kontoverwaltung initialisieren

Die ersten fünf Parameter von `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)` sind von der Anwendung bereitgestellte Funktionen. Im Beispiel ist `initSettings` die `init`-Funktion von [UserConf](https://webc.site/zh/ui/UserConf). Der sechste Parameter ist die Funktion zum Einbinden der Einstellungsseite; wird er weggelassen, wird der Einstellungslink ausgeblendet. Der siebte Parameter ist die Markdown-Adresse der Nutzervereinbarung. Falls nur die Vereinbarung erforderlich ist, übergeben Sie für den sechsten Parameter `undefined`.

```js
const settings = initSettings(loadProfile).push(nameField(rename)),
  offAccounts = init(
    accountLi,
    switchAccount,
    signout,
    signoutAll,
    forget,
    settings,
    '/legal/$LANG/terms.md'
  ),
  offEmail = setEmail(loginEmail),
  offWatch = onAuth(renderUser, showError),
  user = await authOpen()

if (user) {
  const [, name] = user
  showName(name)
}
```

## Kontoeinstellungen

Sowohl das aktuelle Konto als auch die Menüaktionen anderer angemeldeter Konten können die Option „Einstellungen" anzeigen. Nach einem Klick werden die Daten des ausgewählten Kontos in derselben Ebene geöffnet, während die aktuelle Anmeldeidentität erhalten bleibt. Oben links kehrt man zur Liste zurück; die Schließen-Schaltfläche unten beendet das Pop-up. Abgemeldete Konten haben keinen Einstellungslink.

`settings(dom, uid, refresh, onBack)` bindet die Einstellungen anhand der Benutzer-ID ein und gibt eine Funktion zum Entfernen zurück. Eine benutzerdefinierte Einstellungsseite ruft `onBack()` auf, um zur Kontoliste zurückzukehren. Nach erfolgreicher Speicherung der Daten wird `refresh()` aufgerufen, um die Kontoliste zu aktualisieren. Mit [UserConf](https://webc.site/zh/ui/UserConf) können nacheinander Avatar, Benutzername, mehrere E-Mail-Adressen, mehrere Handynummern, Passwörter und benutzerdefinierte Felder hinzugefügt werden. In der Demo wird der Bestätigungscode `123456` verwendet; das ursprüngliche Passwort lautet `demo`. Änderungen bleiben nur auf der aktuellen Seite erhalten.

## Was wird nach erfolgreicher Anmeldung zurückgegeben?

Nach erfolgreicher Anmeldung per E-Mail-Passwort, Handypasswort, SMS-Bestätigungscode oder Drittanbieter-Dienst wird `[uid, name]` zurückgegeben. Auch bei Registrierung und Anmeldung sowie beim Wechseln zwischen Konten werden diese beiden Werte zurückgegeben. `uid` ist eine vom Server zugewiesene positive Ganzzahl als Benutzer-ID, `name` ist ein String als Spitzname. Die Oberfläche zeigt den Spitznamen an, während für Kontobereiche stets `uid` verwendet wird.

- `loginEmail(email, password)` gibt bei Erfolg `[1, 'Mira']` zurück.
- `loginPhone(phone, password)` und `loginSms(phone, code)` geben bei der Anmeldung für dasselbe Konto jeweils `[4, 'Noah']` zurück.
- `authorize(type_id, uid)` gibt bei erfolgreicher Autorisierung über WeChat beispielsweise `[1042, '林夏']` zurück.

Dies sind Beispieldaten. Alle Backend-Callbacks können das Ergebnis direkt zurückgeben oder ein Promise, das zu diesem Ergebnis aufgelöst wird. Nach erfolgreicher Anmeldung sollte der Server bereits eine Sitzung eingerichtet haben. Bei der nächsten Abfrage über `accountLi()` können dieselben `uid` und `name` gelesen werden, und der Status dieser Zeile lautet `CURRENT`.

## Was gibt die Kontoliste zurück?

`accountLi()` gibt ein Array von Kontozeilen zurück. Jede Zeile hat die Form `[uid, name, state, method, account?, avatar?]`. Bei fehlenden Datensätzen wird `[]` zurückgegeben. Bei einem Abfragefehler wird eine Ausnahme ausgelöst; die Oberfläche bietet eine Wiederholungsaktion an.

```js
const rows = [
  [1042, 'Lin Xia', CURRENT, 15, '', '/avatars/xia.webp'],
  [4, 'Noah', SIGNIN, SMS, '+8613800000000'],
  [1, 'Mira', EXITED, EMAIL, 'mira@example.com', '/avatars/mira.webp']
]
```

- `uid` und `name` stimmen mit den Werten aus der Anmeldung überein. Jeder Benutzer wird in einer Zeile dargestellt. Wenn dieselbe Handynummer vom Passwort- zum SMS-Anmeldungsverfahren wechselt, wird der `method`-Wert der ursprünglichen Zeile aktualisiert.
- `state` gibt den Kontostatus an. `CURRENT` (2) bezeichnet das aktuelle Konto, `SIGNIN` (1) andere angemeldete Konten und `EXITED` (0) abgemeldete Konten. Es kann höchstens eine Zeile mit dem Status `CURRENT` geben.
- `method` ist die numerische Kennung des Anmeldeverfahrens. E-Mail entspricht `EMAIL` (1), Handypasswort `PHONE` (5) und SMS `SMS` (4). Bei Drittanbieter-Anmeldungen wird direkt die Plattform-ID aus `setProvider` eingetragen.
- `account` ist ein String mit der E-Mail-Adresse oder Handynummer, der in der Liste angezeigt und bei einer erneuten Anmeldung vorausgefüllt wird. Bei Handynummern bleiben die Landesvorwahl und die führende Null erhalten. Sind Kontoname und Spitzname identisch, wird nur eine einzige Anzeige ausgeführt.
- `avatar` ist eine optionale Bildadresse für den [Avatar](https://webc.site/zh/ui/Avatar). Bei Drittanbieter-Konten mit Avatar wird die fünfte Spalte mit einem leeren String gefüllt; ohne Avatar kann die Zeile direkt nach der vierten Spalte enden. Wird keine Adresse übergeben oder schlägt das Laden fehl, werden weder Avatar noch der Anfangsbuchstabe des Spitznamens oder ein Platzhalterbild angezeigt. Der Avatar befindet sich am Ende der Zeile; bei abgemeldeten Konten wird er grau dargestellt.

In `[1042, 'Lin Xia', CURRENT, 15]` kennzeichnet `1042` den Benutzer und `15` WeChat. Das Backend gibt nur die Plattform-ID zurück; die Liste und die Anmeldeschaltfläche verwenden gemeinsam den Plattformnamen von `setProvider`. Im chinesischen Interface erscheint der Name in chinesischer Schreibweise, im englischen als „WeChat". Die Oberfläche zeigt weder Benutzer-ID noch Plattform-ID an.

## Wechseln, abmelden und entfernen

- `switchAccount(uid)` wechselt zu einem angemeldeten Konto oder öffnet das aktuelle Konto. Bei Erfolg wird `[uid, name]` zurückgegeben.
- `signout(uid)` meldet ein Konto ab. Bei Erfolg wird `ACCEPTED` zurückgegeben; die Zeile bleibt erhalten und ihr Status wird auf `EXITED` geändert.
- `signoutAll()` meldet alle Konten auf diesem Gerät ab. Bei Erfolg wird `ACCEPTED` zurückgegeben; alle Datensätze bleiben erhalten.
- `forget(uid)` entfernt die Anzeigedaten eines bereits abgemeldeten Kontos aus der lokalen Liste auf dem Server. Bei Erfolg wird `ACCEPTED` zurückgegeben. Der Benutzer kann sich weiterhin erneut anmelden.

Der Wert von `ACCEPTED` ist `1`. Werden die genannten Vorgänge abgelehnt, wird `REJECTED` (0) zurückgegeben; bei Anfragefehlern wird eine Ausnahme ausgelöst. Während der Vorgänge wird an der Schaltflächenposition die [Load](https://webc.site/zh/ui/Load)-Animation angezeigt. Nach Erfolg wird die Liste erneut abgefragt, bei einem Fehler ist ein Wiederholungsversuch möglich.

Das Schließen des Pop-ups beendet lediglich die Wartezeit der Oberfläche. Bereits eingereichte Vorgänge zum Anmelden, Registrieren, Zurücksetzen des Passworts, Wechseln, Abmelden und Entfernen werden weiter ausgeführt. Nach erfolgreicher Änderung der Sitzung aktualisiert Auth die weiterhin abonnierte Kontoliste und benachrichtigt andere Registerkarten. Nur der `send`-Callback zum Senden von Bestätigungscodes akzeptiert ein `AbortSignal`.

## Anmeldeoptionen bedarfsgerecht aktivieren

Die Konfiguration erfolgt einmal pro Kanal. Schlägt die Überprüfung der Anmeldung fehl, wird `REJECTED` (0) zurückgegeben; ist das Konto nicht registriert, wird `NOT_REGISTERED` (-1) zurückgegeben. Tritt bei der Anfrage eine Ausnahme auf, wird ein Fehler ausgelöst. Alle Konstanten werden aus `./ui/Auth/_.js` importiert.

```js
const offEmail = setEmail(loginEmail, sendEmail, resetEmail, signupEmail),
  offSms = setSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone),
  offProvider = setProvider(authorize, providers)
```

- `setEmail(loginEmail, send?, reset?, signup?)` aktiviert die Anmeldung mit E-Mail-Adresse und Passwort.
- `setSms(loginSms, loginPhone, send, reset?, signup?)` konfiguriert die SMS-Anmeldung und die Anmeldung mit Handynummer und Passwort einheitlich.
- Für ausschließlich die Anmeldung mit Handynummer und Passwort kann `setSms(undefined, loginPhone)` aufgerufen werden. Für ausschließlich die SMS-Anmeldung kann `setSms(loginSms, undefined, sendSms)` aufgerufen werden. Auf der Anmeldeseite wird mit [TabLine](https://webc.site/zh/ui/TabLine) zwischen den Kanälen gewechselt. Sind beide Anmeldemethoden für das Handy aktiviert, erfolgt der Wechsel über [DropChoice](https://webc.site/zh/ui/DropChoice) neben „Anmeldung per Handy“. Der Titel bleibt unverändert, und der Pfeil kennzeichnet die aktuelle Methode. Die Handynummer bleibt erhalten, während Passwort und Bestätigungscode gelöscht werden.
- Eine erneute Konfiguration ersetzt den gesamten Kanal. Mit `offEmail()`, `offSms()` bzw. `offProvider()` kann die jeweilige gesamte Callback-Gruppe abgemeldet werden.

## Ländervorwahl für Handynummern

Die Anmeldung mit Handynummer und Passwort, die SMS-Anmeldung, die Registrierung und das Zurücksetzen des Passworts verwenden gemeinsam [InputPhone](https://webc.site/zh/ui/InputPhone). Zum Filtern können die Vorwahl, der Regionsname oder der zweistellige Regionscode eingegeben werden; alternativ kann die vollständige Nummer in das Handynummernfeld eingefügt werden. Beim Wechsel der Anmeldemethode oder der Sprache der Benutzeroberfläche bleiben die eingegebene Nummer und die Vorwahl erhalten.

Auth ruft `setName('auth')` auf und speichert die zuletzt eingegebene Handynummer, Vorwahl und Region im localStorage des Geräts unter `webc:phone:auth`. Die Daten werden zwischen Tabs derselben Origin synchronisiert; Passwörter und Bestätigungscodes werden nicht gespeichert. Beim erneuten Anmelden wird ein angegebenes Konto bevorzugt vorausgefüllt. Ist kein Eintrag vorhanden, wird die Standardvorwahl anhand der aktuellen Sprache der Benutzeroberfläche abgeleitet. Nach dem Löschen der Handynummer bleibt die Vorwahl erhalten. Andere Personen, die das Gerät mitbenutzen, können die gespeicherten Nummern ebenfalls sehen.

Alle Handy-Callbacks erhalten einen String mit Pluszeichen und Vorwahl. Wird beispielsweise +86 ausgewählt und `13800000000` eingegeben, wird beim Senden `sendSms(SMS, '+8613800000000', signal)` und bei der Überprüfung `loginSms('+8613800000000', '123456')` aufgerufen. Auch die Kontoliste wird in diesem Format vorausgefüllt. Nach dem Wechsel der Vorwahl wird der Bestätigungscode gelöscht; beim Wechsel zurück zur ursprünglichen Nummer kann der bisherige Countdown für das erneute Senden fortgesetzt werden.

## Registrierung und Zurücksetzen des Passworts

E-Mail und Handy verwenden das folgende gemeinsame Callback-Format. `account` ist die E-Mail-Adresse oder Handynummer des aktuellen Kanals, `code` der Bestätigungscode als String, dessen führende Nullen erhalten bleiben. Bei fehlgeschlagener Überprüfung wird `REJECTED` zurückgegeben; bei Anfragefehlern wird ein Fehler ausgelöst.

- `send(kind, account, signal)` gibt bei Erfolg die Anzahl der Sekunden bis zum nächsten zulässigen Senden zurück. Die Demo gibt standardmäßig `60` zurück; bei der produktiven Integration sind die vom Server zurückgegebenen Sekunden maßgeblich. `kind` ist `SMS` (4) für die SMS-Anmeldung, `SIGNUP` (2) für die Registrierung oder `RESET` (3) für das Zurücksetzen des Passworts. [InputCode](https://webc.site/zh/ui/InputCode) führt die Zeitmessung getrennt nach Zweck, Kanal und Konto und deaktiviert die Schaltfläche zum Senden während des Sendevorgangs und des Countdowns.
- `reset(account, newPassword, code)` gibt bei Erfolg `ACCEPTED` zurück. Dieser Kanal muss sowohl für das Senden von Bestätigungscodes als auch für die Passwortanmeldung konfiguriert sein. Nach Erfolg zurück zur Passwortanmeldeseite dieses Kanals.
- `signup(account, name, password, code)` registriert und meldet an und gibt bei Erfolg `[uid, name]` zurück. Dieser Kanal muss ebenfalls für das Senden von Bestätigungscodes konfiguriert sein. Wenn die Anmeldung `NOT_REGISTERED` zurückgibt, kann in den Registrierungsprozess gewechselt werden. Wenn nur die Registrierung aktiviert ist, kann `setEmail(loginEmail, send, undefined, signup)` aufgerufen werden.
- Beim Klick auf Registrieren oder Passwort zurücksetzen wird der Einstieg anhand der für diese Aktion verfügbaren Kanäle festgelegt. Wenn beide unterstützt werden, zuerst Mobiltelefonnummer oder E-Mail-Adresse auswählen; wenn nur einer unterstützt wird, direkt eingeben; wenn kein Kanal verfügbar ist, den Einstieg ausblenden. Nach der Rückkehr zur Auswahlseite bleiben E-Mail-Adresse und Mobiltelefonnummer jeweils erhalten. Das Passwortfeld verwendet [InputPassword](https://webc.site/zh/ui/InputPassword).
- Wenn `agreementUrl` angegeben ist, wird unter der Schaltfläche „Registrieren“ die „Nutzungsvereinbarung“ angezeigt. Beim Klick wird das Dokument über [BoxMd](https://webc.site/zh/ui/BoxMd) geöffnet; `$LANG` in der Adresse wird durch die aktuelle Sprache ersetzt. Nach dem Schließen der Vereinbarung bleiben das ursprüngliche Formular und der Countdown für den Bestätigungscode erhalten. Wenn die Adresse weggelassen wird, wird die gesamte Zeile ausgeblendet.

## Anmeldung über Drittanbieter

`setProvider(authorize, provider_li)` zeigt die Plattformen in der Reihenfolge der Liste an. Der Autorisierungs-Callback ist `authorize(type_id, uid)`.

- Beim Klick auf die Plattformschaltfläche ist `uid` gleich `0`. Bei erneuter Autorisierung aus einem abgemeldeten Konto wird die numerische Benutzer-ID dieser Zeile übergeben, um mehrere Konten auf derselben Plattform zu unterscheiden.
- Bei erfolgreicher Autorisierung wird `[uid, name]` zurückgegeben. Beispiel: Meldet sich der Benutzer „Linxia" über WeChat an, zeigt die Hauptzeile „Linxia" und die zweite Zeile „WeChat" an.
- Wenn der Benutzer die Autorisierung abbricht, einfach `return` oder `null` zurückgeben. Das Popup behält die ursprüngliche Seite, die bereits ausgefüllten Inhalte und den ursprünglichen Hinweis bei, sodass ein erneuter Versuch möglich ist. Nur wenn ausdrücklich `NOT_REGISTERED` zurückgegeben wird, wird gemäß Konfiguration der Registrierungsprozess gestartet.
- Die Typ-ID der Plattform entspricht dem `method` im serverseitigen Kontodatensatz; zu verwenden sind eindeutige positive Ganzzahlen, die nicht im Bereich `1` bis `5` liegen.

```js
const offProvider = setProvider(authorize, [
  ['Firmenkonto', 'CompanyLogin', 21],
  ['Partner', 'PartnerLogin', 22]
])
```

Jede Zeile ist `[Anzeigename, CSS-Klassenname, Typ-ID]`. Die Symbole verwenden SVG-Hintergrundbilder. Derselbe Klassenname wird gleichzeitig auf die Inline-Schaltfläche von [DropBar](https://webc.site/zh/ui/DropBar) und das Popup-Panel von [DropGrid](https://webc.site/zh/ui/DropGrid) angewendet.

```css
.CompanyLogin > .Ico { background-image: url('./svg/company.svg') }
.PartnerLogin > .Ico { background-image: url('./svg/partner.svg') }
```

`./ui/Auth/providers.js` stellt eine Beispielliste für neun Plattformen bereit und importiert die zugehörigen Styles. Sie können nach Bedarf auswählen, sortieren und Typ-IDs ändern. Für vollständige Anpassung müssen Sie nur `setProvider` importieren und eigene Styles bereitstellen.

## Sitzung und Synchronisierung

- `onAuth(renderUser, showError?)` fragt beim ersten Abonnieren das Konto ab und übergibt anschließend die aktuelle Benutzer-ID und die Liste an `renderUser(uid, rows)`. Ohne aktuelles Konto ist die ID `0`. Bei fehlgeschlagener Abfrage wird nur `showError(error)` aufgerufen. Keiner der beiden Callbacks muss einen Rückgabewert liefern.
- `setBroadcast('app:auth')` aktiviert die Synchronisierung zwischen gleichursprünglichen Tabs. Der Kanal sendet nur Aktualisierungsbenachrichtigungen; jede Seite fragt das Konto selbst ab. Wenn die Anwendung die Sitzung an anderer Stelle ändert, rufen Sie `await authRefresh()` auf. Es wartet, bis diese Aktualisierung abgeschlossen ist; die Liste wird über `onAuth` übergeben.
- `init`, `onAuth` und jedes `setXxx` geben eine eigenständige Bereinigungsfunktion zurück. Beim Verlassen der Seite rufen Sie `offWatch()` auf, um das Abonnement zu beenden. Beim Wechsel der Anwendung rufen Sie `offAccounts()`, `offEmail()` usw. auf, um die Konfiguration freizugeben.
- Wenn Sie eine isolierte Anmeldeinstanz benötigen, verwenden Sie den benannten Export `authBind(methods, providerLi, renderAvatar = Avatar, phone_name = 'auth')`. `methods(channel)` gibt das Callback-Array für diesen Kanal zurück, `providerLi()` gibt `[Autorisierungsfunktion, Plattformliste]` zurück, `renderAvatar` rendert das Kontoavatar, und `phone_name` dient als Name für den Telefonnummernentwurf. Zurückgegeben wird `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog]` für eine eigenständige Instanz; der Standardexport des Moduls verwendet zusammen mit `setEmail`, `setSms` und `setProvider` die anwendungsebene Instanz.

## Dialog und Einbettung

`authOpen(dom?)` ist bereits an [Box](https://webc.site/zh/ui/Box) gebunden und wird standardmäßig am Seitenwurzelknoten eingehängt. Bei erfolgreicher Anmeldung oder erfolgreichem Wechsel wird `[uid, name]` zurückgegeben; beim Schließen, Abbrechen oder wenn noch nicht initialisiert, wird `false` zurückgegeben. Nach dem Schließen wird der Fokus wiederhergestellt. Wenn der Dialog beim Entladen der Seite manuell geschlossen werden muss, können Sie `const [result, close] = authDialog(dom)` aufrufen und mit `await result` dasselbe Ergebnis abrufen.

Für die Einbettung verwenden Sie den Standardexport `Auth`. Rufen Sie `const unmount = Auth(dom, onDone)` auf, um es einzuhängen; bei Erfolg wird der optionale Callback `onDone([uid, name])` ausgeführt. Beim Verlassen der Seite rufen Sie `unmount()` auf.

## Automatisches Einblenden, wenn eine Anfrage eine Anmeldung erfordert

Führen Sie `webc add api` aus und rufen Sie [init(url)](https://webc.site/zh/ui/api) im Anwendungseinstieg auf. Die Standardkonfiguration behandelt `NeedSignin` über [Auth.hix](https://webc.site/zh/ui/Auth.hix). Parallele Anfragen teilen sich einen Dialog; jede Anfrage behält ihren ursprünglichen Fehler. Nach der Anmeldung entscheidet die Geschäftslogik, ob erneut versucht wird. Wenn nur der eigenständige Anmeldedialog verwendet wird, ist keine RPC-Konfiguration erforderlich.

Beim Binden der generierten Anmelde-RPC an die Kontoschnittstelle bleibt der ursprüngliche Rückgabewert erhalten. Die Anmeldeschnittstelle sollte Aufrufe durch Gäste zulassen.

```js
setEmail(loginRpc)
```

## Demo-Konten und Passwörter

Die Demo verbindet sich nicht mit echten Diensten; geben Sie kein echtes Passwort ein. Klicken Sie auf „Demo zurücksetzen“, um die ursprünglichen Konten wiederherzustellen.

- Mira · `mira@example.com` · Passwort `demo` · Aktuelles Konto
- Kai · `kai@example.com` · Passwort `demo` · Angemeldet, zum Wechseln klicken
- Alex · `demo@example.com` · Passwort `demo` · Abgemeldet, zum erneuten Anmelden klicken
- Auf der E-Mail-Anmeldeseite `new@example.com` und ein beliebiges Demo-Passwort eingeben, nach dem Absenden „Mit E-Mail registrieren“ wählen; die E-Mail ist bereits ausgefüllt, Spitzname und Passwort sind frei wählbar. Für die Anmeldung per Telefon +86 wählen und `13800000000` eingeben, Passwort `demo`; alternativ zur SMS-Anmeldung wechseln. Die Demo-Bestätigungscodes für Registrierung, Passwortzurücksetzung und SMS-Anmeldung lauten alle `123456`. Während des Sendens wird nur eine Load-Animation angezeigt; während des Sendens und der 60-sekündigen Wartezeit bis zum erneuten Senden ist die Senden-Schaltfläche deaktiviert. Nach erfolgreichem Senden werden in der Schaltfläche „Code gesendet“ und die verbleibenden Sekunden angezeigt; das Eingabefeld kann weiter ausgefüllt werden.
- Die Anmeldung über Drittanbieterkonten umfasst Google, Apple, GitHub, Microsoft, WeChat, Telegram, Discord, GitLab und Facebook. Auf den Dropdown-Pfeil klicken, um weitere Anmeldeoptionen auszuprobieren. Der WeChat-Demobenutzer ist „Lin Xia“. Ein Sprachwechsel ändert nur die Anzeigenamen der Plattformen. Alle Autorisierungen werden lokal simuliert.

## Synchronisierung mehrerer Tabs

Zwei Demoseiten im selben Browser öffnen und jeweils die Kontoliste öffnen. Auf der ersten Seite zu Kai wechseln; das aktuelle Konto auf der zweiten Seite wird synchron an die erste Stelle gesetzt. Dann das Abmelden oder Entfernen von Konten ausprobieren. Eingaben in gerade ausgefüllten Anmelde- und Registrierungsformularen bleiben erhalten.

Die Demo simuliert das Backend mit lokalem Speicher derselben Origin; die Kontoliste teilt nur numerische IDs, Anmeldestatus und Anmeldemethode. Telefonnummern verwenden separat `webc:phone:auth-demo`; durch Klicken auf „Demo zurücksetzen“ kann dieser Speicher geleert werden. Spitznamen und Passwörter werden nur im Speicher der aktuellen Seite gehalten; andere Seiten zeigen selbst erstellte Konten als „Demobenutzer“ an. Bei der offiziellen Integration den Broadcast-Kanal mit `setBroadcast` konfigurieren.

## Anmeldung und Kontoverwaltung

- Das aktuelle Konto steht immer an erster Stelle. Auf die Kontozeile oder den Pfeil nach rechts klicken, um zu diesem Konto zu gelangen. Durch Klicken auf ein abgemeldetes Konto kann man sich erneut anmelden.
- Auf dem Desktop werden die Aktionsschaltflächen an der Position des Avatars angezeigt, wenn man mit der Maus über die Kontozeile fährt oder sie per Tastatur fokussiert. Auf Touch-Geräten sind die Aktionsschaltflächen immer sichtbar. Auf das Dropdown-Dreieck rechts neben dem Konto klicken und „Abmelden“ wählen, um das Konto abzumelden. Durch Klicken auf den Papierkorb wird der Anzeigeeintrag eines abgemeldeten Kontos entfernt.
- „Alle abmelden“ unten rechts unter der Liste meldet alle Konten auf diesem Gerät ab und behält die Einträge. Nach „Alle abmelden“ wird nur „Konto hinzufügen“ angezeigt.
- Bei vielen Konten nimmt die Liste höchstens 40 % der Viewport-Höhe ein; zum Durchsuchen Mausrad, Touch oder Scrollbalken-Ziehen verwenden.
- Auf „Konto hinzufügen“ auf der linken Seite klicken, um zum Anmeldeformular zu gelangen; auf den Zurück-Pfeil oben links klicken, um zur Kontoliste zurückzukehren. Wenn es für Registrierung oder Zurücksetzung zwei Möglichkeiten gibt, führt der Zurück-Pfeil des Formulars zunächst zur Auswahlseite und dann zurück zur ursprünglichen Anmeldemethode. Beim Wechsel von der SMS-Anmeldung zur Registrierung bleibt nach dem Zurückgehen die Telefonnummer erhalten, der Bestätigungscode wird geleert.
- Die Drittanbieter-Anmeldeschaltflächen werden entsprechend der verfügbaren Breite in einer Reihe angeordnet. Wenn der Platz nicht ausreicht, auf „Weitere Anmeldemethoden“ klicken, um das Symbolfeld zu öffnen, den Plattformanbieter mit den Pfeiltasten auswählen und mit der Eingabetaste anmelden.
- E-Mail-Anmeldung und Handy-Anmeldung können umgeschaltet werden. Beim Umschalten werden E-Mail-Adresse und Handynummer beibehalten, während Passwort und Bestätigungscode gelöscht werden. Nach erfolgreicher Passwortwiederherstellung wird zur Passwortanmeldung des entsprechenden Kanals zurückgekehrt.
