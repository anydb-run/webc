# Puteți introduce manual sau selecta data, luna și anul din calendar

Selectați precizia conform necesității. Pentru data plecării folosiți `InputDate`, pentru luna facturării folosiți `InputMonth`, iar pentru anul absolvirii folosiți `InputYear`. Pentru selecția pe lună sau pe an nu se completează automat valori fictive de zi sau de lună.

```js
const departure = InputDate(form)
departure.init('Data plecării')
```

## Introducere și selecție

- Introduceți `20280229`, `2028/2/29` sau `2028-2-29`. După apăsarea tastei Enter sau părăsirea câmpului de introducere, valoarea este afișată uniform ca `2028-02-29`. Datele invalide se păstrează neschimbate, cu un mesaj de avertizare; apăsați Esc pentru a restabili ultima valoare validă.
- Faceți clic pe calendarul din dreapta sau apăsați ↓ în câmpul de introducere pentru a-l extinde. Faceți clic pe anul sau luna din partea de sus pentru a sări la o altă selecție; butoanele stânga/dreapta schimbă pagina. Fiecare săptămână începe cu ziua de luni.
- Utilizați tastele direcționale pentru a naviga în grila de date, Page Up și Page Down pentru a schimba paginile, iar Enter sau Spațiu pentru a selecta. Apăsați Esc pentru a închide calendarul; navigarea nu modifică valoarea deja selectată.
- În partea de jos puteți șterge valoarea sau puteți selecta data curentă, luna curentă sau anul curent pe baza datei locale a dispozitivului.

## Precizie și valori returnate

```js
const bill = InputMonth(form, onChange),
  graduation = InputYear(form)

bill.init('Luna facturării')
bill.setVal('2026-06')
graduation.init('Anul absolvirii')
graduation.setVal('2024')
```

- În mod implicit, modulul exportă `InputDate`, iar exporturile numite sunt `InputMonth` și `InputYear`. Toate cele trei puncte de intrare acceptă un container de montare și, opțional, `onChange(value)`.
- Valorile sunt, în ordine, `YYYY-MM-DD`, `YYYY-MM` și `YYYY`, cu anul în intervalul 0001–9999. Când valoarea este ștearsă, aceasta este `''`. Se trimite notificare doar atunci când o valoare validă trimisă de utilizator se modifică.
- `init(label)` actualizează eticheta flotantă. Poate fi apelat din nou la schimbarea limbii, păstrând poziția de introducere, selecție și navigare.
- `setVal(text, notify = false)` scrie și formatează valoarea. Returnează `true` în caz de succes și `false` dacă valoarea este invalidă, păstrând valoarea anterioară. Transmiterea `true` activează notificarea la modificarea valorii.
- `getVal()` returnează ultima valoare validă trimisă. `input` este câmpul de introducere nativ și suportă setarea atributelor `name`, `required` și `disabled`. Pentru a citi textul original netrimis, utilizați `input.value`.
- `unmount()` închide calendarul și elimină nodurile și ascultătorii de evenimente.
