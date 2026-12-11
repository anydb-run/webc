# Mehrstufiges binäres Auswahl-Captcha

Auswahl-Captcha-Komponente auf Basis eines nullabhängigen binären Rahmenprotokolls; unterstützt mehrsprachige Echtzeitumschaltung, Konfigurationsgenerierung sowie Verifizierungs- und Endpunktadressen. Die Klickverifizierung wird vollständig vom Backend durchgeführt.

- Einbindung: `Captcha(dom, create_url, verify_url, browser_id, fetch_bin, onPass?)` gibt eine Deinstallationsfunktion zurück
- Popup: `captchaOpen(create_url, verify_url, browser_id, fetch_bin, pop_dom?)` führt die Verifizierung in einem Glas-Popup durch und gibt das vom Backend zurückgegebene binäre Zugangs-Token `Uint8Array` zurück
- Das Protokoll-Decodermodul befindet sich im Verzeichnis `js/`, gibt ein Positions-Array zurück und weist keine dynamischen Objekte zu

## Parameter

- `dom`: Einbindungscontainer-Knoten
- `create_url`: `GET`-Endpunktadresse zum Abrufen des binären Herausforderungsrahmens (erforderlich)
- `verify_url`: `POST`-Endpunktadresse zum Senden der binären Klickkoordinaten (erforderlich)
- `browser_id`: Browser-Bindungsbezeichner `string | Uint8Array` (erforderlich, keine Standardgenerierung)
- `fetch_bin`: Binärer Requester (erforderlich), Signatur: `(url, method, body, browser_id) => Promise<[status, Uint8Array]>`
- `onPass`: Callback bei erfolgreicher Verifizierung, empfängt das vom Backend zurückgegebene Zugangs-Token `Uint8Array`
