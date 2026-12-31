# Navigare cronologică sub formă de carduri cu grupare pe ani

O listă de carduri de dată grupate pe an, destinată listelor de articole de blog și jurnalelor de versiuni; pe desktop, apare ca bară laterală fixată sus, iar pe ecrane înguste (`<= 860px`) se degradează într-o listă obișnuită pe lățimea paginii, compatibilă cu randarea CSR și hidratarea statică SSG.

## Puncte cheie de integrare

Cronologia folosește o listă grupată ca sursă de date. După transmiterea `onPick(href, name)`, aplicația se ocupă de redirecționare. `init(title, group_li)` actualizează sincron titlul, gruparea pe ani și totalul. `setActive(indexOrHref)` actualizează separat elementul curent. Pentru paginile statice este suficient să se apeleze `timelineHydrate(root)` pentru a prelua filtrarea pe etichete.

## Exemplu de utilizare

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const [init, setActive, unmount] = Timeline(host, navigate)
init('Blog', [
  ['2026', [['Lansare motor', '12-06', '/blog/release', true, '2026-12-06']]]
])

// Hidratare progresivă a DOM-ului static (montare filtrare derulantă pe etichete)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parametri și exporturi

- `Timeline(dom, onPick = null, extraRender = null)` returnează `[init, setActive, unmount]`.
- `init(title, group_li)` actualizează titlul, grupurile și numărul. Fiecare grup este `[an, listă de articole]`, fiecare articol este `[titlu, dată, link, selectat, dată ISO]`; linkul implicit este un șir vid, selectarea implicită este falsă, iar când data ISO este omisă se folosește textul datei afișate.
- `setActive(indexOrHref)` actualizează elementul curent după indicele de la zero sau adresa linkului. După transmiterea `onPick(href, name)`, apăsarea pe un card împiedică redirecționarea nativă și apelează callback-ul; după ce callback-ul returnează, aplicația decide navigarea.
- `extraRender(act)` primește nodul zonei de acțiuni la prima montare, poate adăuga butoane sau componente și returnează o funcție de curățare.
- Exportul numit `timelineHydrate(root)`: hidratează meniul derulant `.TagFilter` generat direct de SSR în `ui/TagFilter`, ascunde cardurile nepotrivite și anii goi pe baza atributului `data-tag` al cardurilor și returnează o funcție de dezmontare.
