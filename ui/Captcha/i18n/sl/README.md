# Večkorakova binarna CAPTCHA z izbiro točk

Komponenta CAPTCHA z izbiro točk, ki temelji na protokolu binarnih okvirjev brez odvisnosti; podpira takojšni večjezični preklop ter konfiguracijo naslovov vmesnikov za generiranje in preverjanje, preverjanje klikov pa se v celoti opravlja v ozadju.

- Priklop: `Captcha(dom, create_url, verify_url, browser_id, fetch_bin, onPass?)` vrne funkcijo za odstranitev
- Vpojno okno: `captchaOpen(create_url, verify_url, browser_id, fetch_bin, pop_dom?)` preveri v steklenem vpojnem oknu in vrne binarni žeton za dostop `Uint8Array`, ki ga vrne ozadje
- Modul za dekodiranje protokola se nahaja v imeniku `js/`, vrača polje položajev in ne izvaja dinamične alokacije objektov

## Parametri

- `dom`: vozlišče vsebnika za priklop
- `create_url`: naslov vmesnika `GET` za pridobitev binarnega izzivalnega okvirja (obvezno)
- `verify_url`: naslov vmesnika `POST` za pošiljanje koordinat binarnih klikov (obvezno)
- `browser_id`: identifikator povezave z brskalnikom `string | Uint8Array` (obvezno, privzeto se ne ustvari)
- `fetch_bin`: pošiljatelj binarnih zahtevkov (obvezno), s podpisom `(url, method, body, browser_id) => Promise<[status, Uint8Array]>`
- `onPass`: povratni klic ob uspešnem preverjanju, ki prejme žeton za dostop `Uint8Array`, vrnjen iz ozadja
