# Meniul de linkuri externe din bara de sus

Puneți platforma de găzduire a codului, conturile de socializare sau alte linkuri externe într-un singur buton. Fiecare link se deschide într-o filă nouă, iar adresa poate fi copiată și prin meniul contextual al browserului.

```js
const [init, unmount] = LinkMenu(nav, [
  ['github', 'https://github.com/anydb-run/webc'],
  ['atomgit', 'https://atomgit.com/anydb/webc']
])
```

- `LinkMenu(dom, link_li)` afișează linkurile în ordinea în care sunt transmise. Fiecare element este de forma `[nume cheie, adresă]`; vă rugăm să transmiteți adrese HTTP sau HTTPS de încredere.
- Dacă lista este goală, butonul nu se afișează. Dacă există un singur element, clic pe pictogramă deschide direct linkul. Dacă există mai multe elemente, faceți clic pe buton sau folosiți tastele de direcție sus-jos pentru a extinde meniul, apoi selectați o opțiune cu tastele de direcție și apăsați Enter pentru a o deschide. Apăsați Esc pentru a restrânge meniul și a readuce focusul pe buton.
- `github` și `atomgit` includ propriile pictograme și numele platformei. Pentru celelalte chei, se afișează implicit o pictogramă de lanț și numele cheii. Numele cheii este, de asemenea, numele clasei CSS a linkului; puteți seta `--link-icon: url('./svg/bsky.svg')` folosind `:is(.LinkMenu.bsky, .LinkMenu .bsky)`.
- Puteți apela `init(numele meniului, lista de nume ale linkurilor)` din funcția de apelare înapoi `$i18n` pentru a actualiza numele în ordinea originală, păstrând în același timp focusul. Dacă lista de nume este omisă, se folosesc numele implicite. Pentru un singur link, primul element din listă este folosit ca nume al butonului.
- `unmount()` restrânge meniul, elimină nodul și ascultătorii de evenimente; poate fi apelat în mod repetat.
