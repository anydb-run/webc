# Carduri și liste cu sticlă mată fără cusur

Carduri translucide cu aspect de sticlă pentru linkuri/operațiuni și liste cu grilă adaptivă; la trecerea cursorului, în partea dreaptă apare o săgeată subțire, iar starea activă este evidențiată.

## Puncte cheie de integrare

Apelați `Card(dom)` pentru montare, apoi folosiți `init(item_li, index?)` pentru a afișa linkuri obișnuite, browserul ocupându-se de redirecționare. După ce transmiteți `onPick(item, index)`, la clic se schimbă mai întâi elementul selectat, iar elementul original și indexul sunt transmise funcției de callback pentru ca aplicația să gestioneze navigarea. Folosiți `setActive(-1)` pentru a șterge evidențierea și apelați `unmount()` la părăsirea paginii.

## Exemplu de utilizare

```js
const [init, setActive, unmount] = Card(host, openCard)
init([['Copy', 'Componentă de copiere cu un singur clic', '/Copy']], 0)
```

## Parametri și exporturi

- `Card(dom, onPick?)` returnează `[init, setActive, unmount]`. Fiecare element este de forma `[name, brief, href?]`. Când `init` omite indexul, se păstrează poziția selectată care este încă validă.
- Exportul numit `cardOne(dom, name, brief, href, onTap)`: montează un singur card și returnează `unmount()`
- `.Card > .Name` utilizează un layout flex orizontal cu învârfare, pentru a afișa etichetele de statut pe orizontală, alături de titlu
- `.Card.Draft`: variantă pentru starea de ciornă, cu bordură subțire întreruptă, de culoare chihlimbar, și un fundal sticlos, cald și deschis, utilizată pentru a distinge intrările nepublicate în modul de dezvoltare
