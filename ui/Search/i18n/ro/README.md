# Componentă de căutare pentru panoul de comenzi global

Buton circular de căutare cu efect sticlă mată, asociat cu un panou pop-up de filtrare; suportă scurtăturile `/` și `Cmd+K`, actualizare automată fără reîncărcare a sursei de date de căutare la schimbarea limbii, selecție cu tastele sus/jos de pe tastatură și așezare adaptivă la tastatura software de pe dispozitivele mobile.

## Puncte cheie de integrare

Deschideți panoul pentru a putea introduce text. Componenta încarcă simultan modulul listei de căutare și datele; în timpul așteptării se afișează `Load`, iar în caz de eșec se poate încerca din nou. La selectarea unui rezultat, `onPick(item)` primește intrarea completă, iar aplicația decide cum să navigheze. Dacă doriți să deschideți panoul doar o singură dată, apelați `searchOpen` și salvați funcția de închidere returnată.

## Exemplu de utilizare

```js
const [init, unmount] = Search(
  nav_right,
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)
init(fetchCatalog)
```

Dacă datele provin dintr-un dicționar al componentei, puteți inițializa direct în interiorul callback-ului dicționarului. Când se schimbă limba, apelați din nou `init`; panoul deja deschis va actualiza rezultatele cu noua listă, păstrând termenul de căutare.

```js
const un_i18n = $i18n((copy_title, copy_brief) => {
  init(() => [[copy_title, copy_brief, '/Copy']])
})
```

La închiderea paginii, apelați mai întâi `un_i18n()` pentru a anula abonarea externă, apoi apelați `unmount()` pentru a închide panoul și a elibera scurtăturile de la tastatură.

## Parametri și exporturi

- Apelați `Search(dom, pop_dom, onPick?)` pentru a monta butonul de căutare și scurtăturile de la tastatură; se returnează `[init, unmount]`. Folosiți `init(sourceGet)` pentru a seta sau a înlocui funcția de încărcare.
- Export numit `searchOpen(pop_dom, sourceGet, onPick, onClose, onPushSub)`: deschide direct panoul de căutare și returnează funcția de închidere
- `sourceGet(lang, signal)` primește codul limbii și, opțional, un semnal de anulare; returnează un tablou de intrări sau un Promise care se rezolvă în acel tablou. Fiecare intrare este `[name, brief, href?]`, respectiv numele, descrierea scurtă și, opțional, un link. Dacă nu există rezultate, se returnează `[]`. La schimbarea limbii, înlocuirea sursei de date sau închiderea panoului, semnalul vechi este anulat, iar rezultatele întârziate nu suprascriu noua listă.
- `onPick(item)` primește intrarea completă selectată, fără nicio valoare de returnare. Componenta închide imediat panoul după apelare.
