# Componentă de căutare pentru panoul de comenzi global

Buton circular de căutare cu efect sticlă mată, asociat cu un panou pop-up de filtrare; suportă scurtăturile `/` și `Cmd+K`, actualizare automată fără reîncărcare a sursei de date de căutare la schimbarea limbii, selecție cu tastele sus/jos de pe tastatură și așezare adaptivă la tastatura software de pe dispozitivele mobile.

## Exemplu de utilizare

```js
// Metoda 1: transmiteți un încărcător de liste `(lang) =>`, iar la schimbarea limbii datele se actualizează automat fără reîncărcare
const [setList, unmount] = Search(
  nav_right,
  (lang) => fetchCatalog(lang),
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)

// Metoda 2: Utilizați $i18n pentru a împinge activ cea mai recentă funcție de încărcare (efect imediat în timpul deschiderii panoului)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList(() => [[copy_title, copy_brief, '/Copy']])
})
```

## Parametri și exporturi

- Exportul implicit `Search(dom, source, pop_dom, onPick)` atașează butonul de căutare și scurtăturile globale, returnând `[setList, unmount]`; `setList(nextSource)` acceptă, de asemenea, o funcție de încărcare
- Exportul numit `searchOpen(pop_dom, source, onPick, onClose, onPushSub)` deschide direct panoul de căutare și returnează funcția de închidere
- `source(lang)`: funcție de încărcare care returnează o listă `[name, brief, href?]` sau un Promise; este reapelată automat la schimbarea limbii
