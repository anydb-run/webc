# Convertirea diagramelor Mermaid în SVG

În zona de demonstrație, comutați între ramurile de cache, reîncercările la eșec și grupurile de servicii; editați sursa pentru a previzualiza. Fiecare exemplu își păstrează modificările independent; «Restabilește exemplu» resetează doar exemplul curent.

Atât browserul, cât și serverul pot genera direct diagrame de flux, fără a accesa elementele paginii. Componenta Markdown `Md` încarcă randatorul doar atunci când întâlnește un bloc de cod `mermaid`.

```js
const svg = mermaid(`flowchart TD
  subgraph api["Stratul de acces"]
    direction LR
    A["Gateway<br>9000"] --> B["Serviciu"]
  end
  B ==>|Scriere| C[("Stocare")]`)
```

- `mermaid(src)` returnează sincron un șir de caractere SVG. Dacă tipul diagramei nu este acceptat sau nu există noduri, returnează un șir vid, iar `Md` păstrează blocul de cod original.
- `isFlowchart(src)` verifică doar declarațiile `flowchart` sau `graph`; la importarea separată, nu încarcă codul de layout și de randare.
- Pentru a citi coordonatele nodurilor, se pot apela succesiv `parseFlow(src)`, `layoutGraph(parsed)` și `renderSvg(layout)`. La eroare de parsare, `parseFlow` returnează `null`.

## Layout

- Sunt acceptate `TD`, `TB`, `BT`, `LR` și `RL`. Pentru grupările imbricate, direcția poate fi specificată separat prin `direction`.
- Titlul grupării este plasat deasupra chenarului, iar linia scurtă din stânga este aliniată cu chenarul. Conexiunile inter-straturi ocolesc exteriorul stratului de mijloc. Pe ecrane înguste, se poate derula orizontal în interiorul diagramei `Md`.
- Spațiile de pe ambele părți ale unei muchii pot fi omise, de ex. `A-->B`. Folosiți `A & B --> C` pentru a îmbina ramuri și `A -.->|reîncercare| A` pentru a desena o buclă.
- Un nod poate fi împărțit pe mai multe rânduri cu `<br>`, `\n` sau un caracter de linie nouă din interiorul ghilimelelor. Primul rând afișează numele, iar rândurile următoare afișează descrierea cu un font mai mic.
- Sunt acceptate noduri dreptunghiulare, cu colțuri rotunjite, în formă de capsulă, cilindrice, romboidale, circulare și de sub-proces, precum și linii continue, punctate, groase și săgeți bidirecționale.

Un nod poate fi scris și astfel: `A@{ shape: cyl, label: "数据库" }`. Formele nesuportate afișează eticheta într-un dreptunghi. Muchiile pot avea un număr de ordine; animațiile și curbele personalizate nu sunt încă prelucrate.

## Extensii și verificare

- La adăugarea de sintaxă pentru noduri, înregistrați în tabelul de forme din `node.js` delimitatorii de început și de încheiere, precum și numele formei. Delimitatorul de început mai lung se plasează înaintea celui mai scurt, de ex. se potrivește mai întâi `[[`, apoi `[`.
- `scan.js` localizează frontierele enunțurilor, atributelor și etichetelor. Virgulele, punctele-virgulă și caracterele de linie nouă din interiorul ghilimelelor se păstrează; parantezele din valorile atributelor pot fi imbricate. Stilul este în continuare validat separat de `style.js`.
- `rank.js` parcurge nodurile printr-o stivă explicită, eliminând doar muchiile de întoarcere și cele duplicate la calcularea nivelurilor. `route.js` alocă porțile pe baza muchiilor originale; curbele sunt eșantionate doar dacă există etichete de muchii în graf.
- După modificarea sintaxei sau a aranjamentului, rulați `bun test test/mermaid.test.js test/dist.test.js` pentru a verifica structura grafului, coordonatele și dimensiunea importului pe cerere. Folosiți demonstrația din pagină pentru a reverifica ramurile, buclele și grupurile.

## Paletă de culori

Gruparea cea mai exterioară și etichetele conexiunilor sunt transparente, grupările imbricate au un gri deschis, iar nodurile au fundal alb. Conexiunile se întrerup la chenarul etichetei, pentru a nu trece peste text. În mod implicit, nu se folosesc umbre.

- `--mmd-border` controlează uniform chenarele grupărilor și ale nodurilor.
- `--mmd-accent` controlează linia scurtă a titlului, linia groasă și eticheta acesteia, folosind implicit culoarea principală a site-ului `--c-main`. `--mmd-line` controlează conexiunile obișnuite.
- `--mmd-fg` și `--mmd-sub` controlează, respectiv, textul principal și textul descriptiv. Etichetele conexiunilor folosesc un font semi-gras; chenarul are aceeași culoare cu textul, iar grosimea liniei este setată în funcție de grosimea trăsăturilor textului. Etichetele liniilor groase folosesc culoarea principală, iar etichetele obișnuite folosesc culoarea textului descriptiv.
- `--mmd-group` controlează culoarea de fundal a grupărilor imbricate, iar `--mmd-card` controlează culoarea de fundal a nodurilor. `--mmd-node` poate suprascrie culoarea de fundal a nodurilor.
- Culorile nodurilor specificate în diagramă prin `style` sau `classDef` au prioritate față de stilurile implicite.
