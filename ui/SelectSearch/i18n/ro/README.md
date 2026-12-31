# Meniu derulant cu selecție unică ce permite căutarea după nume, cod scurt și aliasuri

Introduceți un cuvânt cheie pentru a filtra opțiunile; folosiți tastele direcționale și Enter pentru a confirma, sau selectați cu mouse-ul sau prin atingere pe ecranul tactil. Tasta Esc anulează editarea și restabilește opțiunea anterioară. La părăsirea câmpului de introducere, conținutul care corespunde exact va fi confirmat automat. Stratul flotant este poziționat folosind [dropPanel](https://webc.site/zh/ui/dropPanel), iar pentru listele lungi se reutilizează bara de derulare virtuală din [Scroll](https://webc.site/zh/ui/Scroll); înălțimea se ajustează în funcție de conținut după filtrare.

```js
const city = SelectSearch(form)
city.init('Oraș', [['tokyo', 'Tokyo'], ['paris', 'Paris']])
```

```js
const airport = SelectSearch(form, onChange, form)
airport.init('Aeroport', [
  ['pudong', 'Shanghai Pudong', 'PVG', ['Shanghai', 'Pudong']],
  ['haneda', 'Tokyo Haneda', 'HND', ['Tokyo', 'Haneda']]
], 'haneda')
```

- `SelectSearch(dom, onChange?, anchor?)` se atașează în interiorul lui `dom`. Când utilizatorul confirmă o nouă opțiune, se apelează `onChange(value)`. Stratul flotant are implicit aceeași lățime cu câmpul de introducere; se poate transmite și un rând de formular compus ca element de aliniere.
- `init(label, item_li, value?)` actualizează pe loc eticheta și opțiunile. Fiecare element are forma `[valoare unică, nume, cod scurt?, listă de aliasuri?]`; toate câmpurile sunt șiruri de caractere, iar lista de aliasuri este un tablou de șiruri. Numele permite potrivire parțială, iar codul scurt și aliasurile permit potrivire pe prefix. Când este setat un cod scurt, acesta se afișează după selecție, iar numele apare deasupra.
- Dacă se omite `value`, selecția curentă se păstrează; când valoarea devine invalidă, se selectează prima opțiune. O listă goală dezactivează câmpul de introducere. La actualizarea listei, cuvântul cheie în curs de introducere se păstrează.
- `input` este un câmp de introducere nativ. `getVal()` returnează valoarea confirmată; pentru o listă goală, returnează un șir vid. `isEditing()` indică dacă există în prezent o introducere neconfirmată.
- `setVal(value, notify = false)` setează opțiunea; implicit nu declanșează callback-ul. Valorile inexistente sunt ignorate.
- `unmount()` închide stratul flotant și curăță nodurile, ascultătorii și abonamentele la limbă.
