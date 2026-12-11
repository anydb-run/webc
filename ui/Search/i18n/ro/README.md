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

// Metoda 2: în combinație cu $i18n, trimiteți activ lista actualizată (efectul este imediat cât timp panoul este deschis)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList([[copy_title, copy_brief, '/Copy']])
})
```

## Parametri și exporturi

- Exportul implicit `Search(dom, source, pop_dom, onPick)`: montează butonul de căutare și scurtăturile globale de tastatură și returnează `[setList, unmount]`
- Exportul numit `searchOpen(pop_dom, source, onPick, onClose)`: deschide direct panoul de căutare și returnează funcția de închidere
- `source`: acceptă un tablou de liste `[name, brief, href?]` sau o funcție de încărcare dinamică `(lang) => list | Promise<list>`
