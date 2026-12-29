# Anmeldestatus und Plugin-Registrierung

`user` ist eine rein skriptbasierte Infrastruktur ohne Benutzeroberfläche und ohne Styling, die von [Auth](../Auth/) und den verschiedenen einsteckbaren Anmeldekomponenten ([AuthMail](../AuthMail/), [AuthSms](../AuthSms/), [AuthOauth](../AuthOauth/), [AuthAccount](../AuthAccount/)) gemeinsam genutzt wird, um Kontostatus, tabellübergreifende Benachrichtigungen und Protokollkonstanten bereitzustellen.

## Globaler Status und Sitzungsschnittstellen

- `USER_ID`: ID des aktuell angemeldeten Benutzers; bei nicht angemeldetem Zustand `0`
- `USER`: Array mit den Daten des aktuellen Benutzers `[uid, name, state, via, account?, avatar?]`; bei nicht angemeldetem Zustand `null`
- `USER_LI`: Momentaufnahme der lokalen Kontoliste
- `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)`: Bindet die Backend-Schnittstelle für Konten
- `onAuth(renderUser, showError?)`: Abonniert Kontowechsel; beim ersten Abo wird sofort eine Abfrage ausgelöst und die neueste Momentaufnahme abgespielt
- `authRefresh()`: Aktualisiert die Momentaufnahme des aktuellen Kontos und benachrichtigt gleichursprüngliche Tabs
- `setBroadcast(name)`: Aktiviert oder deaktiviert die tabellübergreifende Ungültigkeitsbenachrichtigung über `BroadcastChannel`
- `use(...plugin_li)`: Registriert oder ersetzt Plugins anhand ihrer Plugin-ID; gibt eine Bereinigungsfunktion zurück, die nur die eigene Registrierung aufhebt
- `pluginLi()` / `onPlugin(fn)`: Liest die aktuell registrierte Plugin-Liste oder abonniert sie
- `sessionNew(onState?)`: Erstellt eine vollständig isolierte Sitzung und eine eigene Plugin-Registrierungsinstanz für Demo- und Multi-Instance-Szenarien

## Protokollkonstanten

Alle Statuscodes, Modusnummern und Array-Index-Konstanten werden einheitlich aus `./ui/user/_.js` importiert; es wird ausschließlich über reine Array-Tupel kommuniziert, ohne Objekt-Schnittstellen:

- Ergebnisse und Status: `NOT_REGISTERED`（-1）、`REJECTED`（0）、`ACCEPTED`（1）、`EXITED`（0）、`SIGNIN`（1）、`CURRENT`（2）
- Modi und Plugin-Nummern: `EMAIL`（1）、`SIGNUP`（2）、`RESET`（3）、`SMS`（4）、`PHONE`（5）、`PROVIDER`（6）、`MANAGE`（7）、`ACCOUNT`（8）
- Plugin-Typen: `PLUG_CHANNEL`（1）、`PLUG_OAUTH`（2）、`PLUG_ACCOUNT`（3）
- Indizes der Kontodatenzeile: `U_ID`、`U_NAME`、`U_STATE`、`U_VIA`、`U_ACCOUNT`、`U_AVATAR`
