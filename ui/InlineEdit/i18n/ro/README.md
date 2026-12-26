# Editează pe loc un singur rând de text

Potrivit pentru text scurt, cum ar fi nume de utilizator sau porecle. Apasă pe creion sau fă dublu clic pe valoarea curentă; caseta de introducere va înlocui rândul de afișare și va selecta textul original. Apasă Enter sau fă clic pe bifă pentru a salva, apasă Esc sau fă clic pe X pentru a anula. Dacă pierzi focusul, schița va fi păstrată.

```js
const [init, start, unmount] = InlineEdit(dom, 'Mira', rename, onSaved, 'nickname')
init('nume_utilizator', 'Acest nume de utilizator este deja ocupat')
```

- `rename(value)` primește un text din care au fost eliminate spațiile de la început și de la sfârșit. La salvare reușită returnează `1`, la respingere returnează `0`, iar la eroare de rețea aruncă direct o excepție. Acceptă returnare asincronă.
- Conținutul gol nu poate fi trimis. Dacă conținutul nu s-a modificat, caseta se închide imediat. În caz de eșec al salvării, introducerea este păstrată; după modificare, poți încerca din nou. Doar dacă modificarea este efectiv realizată cu succes se apelează funcția opțională `onSaved(value)`.
- Ultimul parametru este `autocomplete` al casetei de introducere native, valoarea implicită fiind `off`.
- `init(title, invalid?)` actualizează eticheta și mesajul de respingere. Poate fi apelată din nou la schimbarea limbii, menținând introducerea curentă neschimbată.
- Butoanele externe pot apela `start()` pentru a începe editarea. La părăsirea paginii, apelează `unmount()`.

Când se trimit mai multe casete de introducere simultan, se poate folosi `editForm` din [EditRow](https://webc.site/zh/ui/EditRow) pentru a monta formularul pe o pagină separată.
