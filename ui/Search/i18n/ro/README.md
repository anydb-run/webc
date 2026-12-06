# Componentă de căutare pentru panoul de comenzi global

Buton circular de căutare cu efect de sticlă mată, asociat unui panou pop-up de filtrare, care acceptă tastele rapide `/` și `Cmd+K`, navigarea cu săgețile sus/jos și un layout adaptiv pentru tastatura soft de pe dispozitivele mobile.

## Exemplu de utilizare

```js
const unmount = Search(
  nav_right,
  () => [['Copy', 'Copiere componentă cu un singur clic', '/Copy']],
  modal_host,
  ([name, , href]) => console.log(name, href)
)
```

## Parametri și exporturi

- Exportul implicit `Search(dom, listGet, pop_dom, onPick)`: montează butonul de căutare și tastele rapide globale și returnează `unmount()`
- Exportul numit `searchOpen(pop_dom, listGet, onPick, onClose)`: deschide direct panoul de căutare și returnează funcția de închidere
- `listGet`: acceptă un tablou sau o funcție sincronă/asincronă care returnează o listă de tip `[name, brief, href?]`
