# Meniul de operațiuni derulabil

Se extind operațiunile cu butonul triunghiular. Meniul se afișează în partea de sus a browserului și poate fi plasat într-o fereastră pop-up sau într-o listă derulabilă. Se închide automat la clic în afara meniului sau la derularea listei.

```js
const [init, unmount] = DropMenu(dom, [[rename], [duplicate]], 'BtnC')
init('Mai multe operațiuni', ['Redenumire', 'Creare copie'])
```

- `DropMenu` este potrivit pentru operațiuni text. Pictograma și textul fiecărui element sunt centrate împreună. Meniurile cu mai multe elemente își stabilesc lățimea pe baza celui mai lung rând, iar textul este aliniat la stânga.
- Fiecare element de meniu este `[callback, numeClasăStilPictogramă?]`. La transmiterea unui nume de clasă, se poate folosi `.numeClasă > .Ico` pentru a configura pictograma.
- Al treilea parametru este numele clasei de stil pentru butonul de declanșare. `DropMenu` folosește implicit `BtnIco`.
- În callback-ul `$i18n`, apelați `init(numeMeniu, listăTextElementeMeniu)` pentru a comuta limba. Butonul și meniul partajează același nume pentru accesibilitate, iar bulele de text nu se afișează la trecerea cu mouse-ul.
- Folosiți săgețile sus/jos pentru a deschide meniul sau a muta focusul, tasta Enter pentru a executa, iar Esc pentru a închide meniul și a reveni la butonul de declanșare.
- Apelați `unmount()` pentru a elimina componenta și ascultătorii.

## Puncte cheie pentru integrare

Mai întâi furnizați callback-ul de clic pentru fiecare element, apoi folosiți `init(trigger, label_li)` pentru a seta numele butonului și ale elementelor de meniu în aceeași ordine. Când schimbați doar limba, resetați etichetele. La dezinstalare, apelați `unmount()`.

## Parametri și exporturi

- Exportul implicit este `DropMenu(dom, item_li, cls = 'BtnIco')`, returnând `[init, unmount]`. Fiecare element este `[pick, iconClass?]`, iar `cls` este numele clasei de stil pentru butonul de declanșare.
- Exportul numit este `dropMount(dom, item_li, cls, panel_cls = '', fit, nextRow)`, returnând `[init, buttons, unmount]`. `panel_cls` adaugă o clasă panoului, `fit(menu, width, height)` ajustează layout-ul stratului flotant, iar `nextRow(buttons, index, delta)` gestionează navigarea cu tastele săgeată într-o grilă cu mai multe rânduri.
- `dropBind(dom, item_li, cls, panel_cls, onPick?, fit?, nextRow?)` primește nodul elementului de meniu deja creat și returnează `[init, unmount]`. După selectare, meniul se ascunde mai întâi, apoi se apelează `onPick(index)`, păstrând redirecționarea nativă a linkului. Meniurile cu linkuri externe pot folosi direct [LinkMenu](https://webc.site/zh/ui/LinkMenu).

Pentru panoul de pictograme, utilizați [DropGrid](https://webc.site/zh/ui/DropGrid); pentru butoanele compactate automat, utilizați [DropBar](https://webc.site/zh/ui/DropBar); pentru a evidenția elementul curent, utilizați [DropChoice](https://webc.site/zh/ui/DropChoice).
