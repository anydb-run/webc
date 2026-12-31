# Combinarea setărilor de cont după necesitate

Folosiți `init(load)` pentru a crea pagina de setări și adăugați câmpurile prin `push` în ordinea de afișare. Fiecare instanță se configurează independent; câmpurile neadăugate nu vor fi afișate. O configurație minimă necesită un singur câmp.

```js
const settings = init(load).push(nameField(rename))
```

Când se deschide pagina de setări, se afișează mai întâi `Load`. După ce datele sunt pregătite, se afișează rezumatul. Meniul și caseta de confirmare a ștergerii se încarcă doar la deschiderea listei de contacte; în timpul încărcării se afișează `Load`. Componentele pentru introducerea numărului de telefon, codul de verificare, parola sau decuparea imaginii se încarcă doar la accesarea paginii de editare. În timpul așteptării se poate reveni; rezultatele întârziate nu vor suprascrie pagina curentă.

Comutatorul „Avatar existent" din demonstrație servește la compararea celor două opțiuni: încărcare și decupare. După dezactivare și reactivare, se restabilește ultimul avatar salvat. Comutatorul afectează doar demonstrația; la integrare, starea de afișare este determinată de adresa avatarului din date.

## Câmpuri combinate

`push(...field_li)` returnează aceeași funcție de montare, permițând apeluri în lanț. Adăugarea de câmpuri în timpul deschiderii paginii păstrează intrările existente și numărătoarea inversă a codului de verificare.

```js
const settings = init(load)
  .push(avatarField(upload), nameField(rename))
  .push(emailField(sendEmail, saveEmail, primaryEmail, removeEmail))
  .push(phoneField(sendPhone, savePhone, primaryPhone, removePhone))
  .push(passwordField(changePassword))

const off = initAuth(accountLi, switchAccount, signout, signoutAll, forget, settings)
```

`initAuth` este funcția `init` a [Auth](https://webc.site/zh/ui/Auth). Se poate apela direct și `const unmount = settings(dom, uid, onSaved, onBack)`. Dacă se transmite `onBack`, pagina principală afișează un buton de revenire. După salvarea cu succes, se apelează funcția opțională `onSaved` pentru a notifica reîncărcarea listei de conturi din exterior. La părăsirea paginii, se apelează `unmount()`.

## Mod de editare

- Când nu există un avatar, se afișează „Avatar". Apăsarea pe text sau pe creion permite selectarea directă a unei imagini. Dacă există deja un avatar, apăsarea pe imagine sau pe creion deschide [ImgCrop](https://webc.site/zh/ui/ImgCrop), unde se poate redecupa sau schimba imaginea. Avatarul se actualizează doar după salvare.
- Numele de utilizator se editează pe loc cu [InlineEdit](https://webc.site/zh/ui/InlineEdit). Apăsarea pe Enter salvează, iar Esc anulează.
- Parola și datele de contact se editează pe pagini separate. La revenire, conținutul nesalvat se aruncă. Pagina principală de setări afișează doar adresa de e-mail principală și numărul de telefon principal.

## Citirea datelor

`load(uid, signal)` returnează `[nume utilizator, listă e-mailuri, listă numere de telefon, adresă avatar, dacă parola este setată]`. Fiecare contact este de forma `[valoare, dacă este principal]`. Fiecare tip de contact are un singur element principal; listele goale sunt reprezentate prin `[]`, iar lipsa unui avatar prin șirul vid. Nu returnați parola.

```js
const profile = [
  'Mira',
  [['mira@example.com', true], ['work@example.com', false]],
  [['+8613900000000', true]],
  '/avatar/mira.webp',
  true
]
```

`uid` este ID-ul utilizatorului din rândul care a deschis setările și poate fi diferit de contul curent. Serverul trebuie să verifice starea autentificării și permisiunile de operare pe baza acestui ID. În caz de eșec al încărcării, se poate încerca din nou; la părăsirea paginii de setări, încărcarea se anulează, iar rezultatele întârziate sunt ignorate.

## Salvarea datelor

Callback-ul poate returna direct rezultatul sau un `Promise`. Cu excepția operațiunilor de încărcare și trimitere a codului de verificare, o salvare reușită returnează `1`, respingerea returnează `0`, iar excepțiile cererii sunt aruncate direct. În caz de eșec, se păstrează intrarea. În timpul salvării, trimiterea în dublu este interzisă. După returnare sau închiderea ferestrei modale, operațiile deja transmise continuă să se execute; după succes, se notifică din nou o actualizare externă.

- `rename(uid, name)` salvează numele de utilizator cu spațiile albe de la început și de la sfârșit eliminate, corespunzând numele de afișare din lista conturilor.
- `upload(uid, file)` primește fișierul PNG decupat la 512 × 512. În caz de succes, returnează adresa afișabilă a avatarului; în caz de eșec, returnează un șir gol. Poți folosi `avatarField(upload, renderAvatar)` pentru a personaliza afișarea avatarului; `renderAvatar(dom, url)` returnează o funcție de dezmontare. Adresa avatarului trebuie să fie lizibilă de canvas. Dacă valoarea afișată este un identificator de resursă, poți transmite al treilea parametrul `source(value, container)` pentru a obține o adresă de imagine lizibilă.
- Al patrulea parametru al `avatarField(upload, renderAvatar, source, min_size)` permite specificarea lungimii minime a laturii de decupare pe imaginea originală. În mod implicit, pentru afișare la 2×, se păstrează 256 de pixeli. Când se utilizează renderizarea implicită, se poate scrie `avatarField(upload, undefined, undefined, 320)`. Dacă decodarea imaginii eșuează sau dimensiunea este insuficientă, salvarea nu este posibilă.
- `changePassword(uid, current, next)` modifică parola. La prima stabilire a parolei, `current` este un șir gol. Interfața verifică de două ori noua parolă, iar serverul validează parola curentă și noua parolă.

## Mai multe adrese de e-mail și numere de telefon

Cele două tipuri de date de contact folosesc aceeași serie de operațiuni. La prima apăsare a creionului, se adaugă direct. Dacă există deja înregistrări, apăsarea creionului deschide lista de administrare, iar butonul cu plus din partea de jos permite adăugarea de alte înregistrări. Fiecare înregistrare poate fi editată. Meniul altor elemente permite configurarea ca element principal sau confirmarea eliminării. Pentru a elimina elementul principal, mai întâi se configurează altul ca element principal.

- `send(uid, value, signal)` trimite un cod de verificare la noua adresă de e-mail sau număr de telefon și returnează numărul de secunde de așteptare pentru retrimitere. În caz de eșec la trimitere, se aruncă o excepție. Anularea editării întrerupe trimiterea. Numărul de telefon include prefixul internațional, de exemplu `+8613900000000`.
- `save(uid, previous, value, code)` validează și adaugă sau înlocuiește datele de contact. La adăugare, `previous` este un șir gol, iar prima înregistrare devine automat elementul principal. La înlocuire, starea de principal este păstrată.
- `primary(uid, value)` configurează valoarea specificată ca unicul element principal pentru acest tip. Elementul principal anterior rămâne ca element obișnuit.
- `remove(uid, value)` elimină elementele care nu sunt principale.

## Extensii

`settings.push(customField)` adaugă un component personalizat. `customField(dom, uid, profile, onSaved, open)` primește nodul de montare, ID-ul utilizatorului, datele curente, callback-ul de reîmprospătare și funcția de deschidere a unei subpagini. Componenta poate combina [EditRow](https://webc.site/zh/ui/EditRow); după o salvare reușită se invocă `onSaved?.()`; returnează o funcție de dezmontare care eliberează ascultătorii și resursele proprii.

Apelarea `open(view)` intră într-o subpagină. `view(body, setTitle, back)` montează conținutul în `body`; apelarea `setTitle(text)` actualizează titlul; se returnează o funcție de dezmontare. După o salvare reușită sau la anulare, se apelează `back()`. Pentru pagini cu mai multe niveluri, `open(view, previous)` poate specifica cum se reconstruiește pagina anterioară; dacă se omite, se revine la pagina principală de setări.
