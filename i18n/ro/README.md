# webc

Un sistem minimalist, fără framework, de componente web funcționale și un lanț de unelte de build.

Fiecare componentă este stocată într-un director independent, conținând codul sursă, stilurile, intrările multilingve și punctul de intrare pentru previzualizare; în etapa de build se poate genera un produs ESM nativ, fără nicio dependență npm, care poate fi descărcat și modificat direct sau importat printr-un URL online cu `import`.

Pe baza [oxc-parser](https://www.npmjs.com/package/oxc-parser), apelurile `$i18n` se rescriu la compilare: în mod de dezvoltare se accesează termenii după numele cheii, în mod de producție după indicele din matrice, iar la comutareale limbii textul interfeței se actualizează pe loc, fără a reîncărca pagina.

În timpul dezvoltării, intrările se încarcă la cerere pe componentă și se suportă actualizarea în timp real; pachetele publicate independent și demonstrațiile de componente încarcă leneș, la cerere, pachetele de limbă corespunzătoare; textul principal al întregului site este combinat pe limbă în fișiere cu hash de conținut, care pot fi încărcate opțional într-o stocare de obiecte sau scrise într-un director local.

## Ghid de dezvoltare

- [Fluxul de dezvoltare a componentelor](./dev.md): arhitectură de reutilizare pe patru niveluri, creare cu generator de schelet, redactarea logicii și fluxul de acceptare
- [Stiluri și specificații de design fără cusur](./styl.md): sistemul de bază `Lg`/`Bg`/`Btn`, prevenirea conflictelor de nume de clase și specificația sticlei lichide
- [Ghid pentru redactarea și depanarea demonstrațiilor](./demo.md): previzualizare fără backend, multilingvism la cerere, actualizare în timp real și listă de verificare pentru acceptare în browser
- [Specificații multilingve și de documentație în timpul compilării](./i18n.md): formatul intrărilor, macro-ul `$i18n`, actualizarea reactivă a surselor de date dinamice și traducere

## Instalare

Instalați global instrumentul de linie de comandă (este necesară pre-instalarea [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

În timpul dezvoltării din codul sursă al acestui depozit, după instalarea dependențelor, puteți rula rapid prin script:

```sh
bun i
bun dev
bun test
```

## Utilizare

Creați o componentă, porniți previzualizarea site-ului de prezentare, construiți într-un doi pași un pachet de componentă independent și îl descărcați în proiectul consumator:

```sh
# Crearea unui schelet nou pentru componentă
webc new Alert

# Pornirea previzualizării site-ului de prezentare cu toate componentele (accesați http://127.0.0.1:3000 în browser)
webc dev

# Pornirea depanării izolate a unei singure componente (accesați http://127.0.0.1:3000 în browser)
webc dev Copy

# Build și previzualizare locală a unui site static independent (HTML + Insule + pachete de limbă pentru demonstrație, încărcate leneș)
webc site --preview

# Pasul 1: Construcția componentelor descărcabile, lizibile, fără nicio dependență npm, în dist/dl
webc dl

# Pasul 2: Construcția, din dist/dl, a unui pachet pe două niveluri, cu referințe URL online și publicare npm, în dist/pub
webc pub

# Descarcă componentele și dependențele lor din CDN sau dintr-un director local, fără npm, în ext/webc (fără a modifica package.json)
webc add Copy Toast
```

Puteți importa direct în browser sau în codul front-end, printr-un URL online, produsul construit în pasul al doilea (componentele de stil pur sunt importate doar pentru efectele secundare):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## Structura pachetelor

- [@webc.site/3d](../../pkg/3d/)：compresor de shadere WGSL, încărcător Rspack și unelte de benchmark pentru validare WebGPU, detalii în [documentația instrumentelor 3D](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): instrument de linie de comandă care integrează generatorul de schelet, depanarea, traducerea, build-ul în doi pași, descărcarea fără npm și procesul de împachetare a site-ului static
- [@webc.site/compile](../../pkg/compile/): compilator AST pentru `$i18n`, scaner de dependențe importate și validator de compilare pentru pachetele de limbă `.nt`
- [@webc.site/pugc](../../pkg/pugc/): Compilator de șabloane Pug, generează funcții de randare HTML pe partea de server și module DOM incrementale pentru browser
- [@webc.site/rsbuild](../../pkg/rsbuild/): plugin pentru [Rsbuild](https://rsbuild.dev/) care integrează validarea Stylus, generatorul de bootstrap comun și transformarea compilată a `$i18n`
- [@webc.site/site](../../pkg/site/): motor de site static și de împachetare a demonstrărilor, bazat pe Pug și Markdown; pentru detalii, vezi [interfața de construcție a site-ului](../../pkg/site/i18n/zh/README.md)

## Directoarele componentelor

- `ui/<nume_modul>/`: toate modulele de prim rang, care pot fi referite și descărcate independent, sunt așezate plat sub [ui/](../../ui/):
  - Utilitare pure JS (denumire camelCase cu literă mică inițială, ex. [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/) etc.): conțin implicit doar `_.js` și `i18n/<limbă>/README.md` (modulele care necesită testare interactivă, cum ar fi `dom`, pot include și un `demo/`), fără `_.styl`
  - Componente de stil de bază (clasa `style`, nomenclatură PascalCase): conțin doar `_.styl` și un punct de intrare `_.js` fără exporturi JS, care generează efecte secundare (importă propriul stil și stilurile de bază dependente), fiind referențiate direct prin `import 'https://.../Load.js'`
  - Componente interactive și de layout (clasa `ui`, nomenclatură PascalCase): includ `_.js`, `_.styl`, `i18n/<limbă>/README.md` și `demo/`, exportând interfețe de montare bazate pe funcții pure
  - `i18n/<limbă>/_.nt`: intrări cheie-valoare așezate plat, pe un singur nivel, care suportă interpolarea de șabloane [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
  - `demo/`: punct de intrare pentru previzualizare independentă și intrări `demo/i18n/<limbă>/_.nt` dedicate demonstrației; izolate automat la construirea pachetelor de componente `dl`/`pub` și a pachetelor de limbă ale site-ului principal, fără a fi incluse în pagina de pornire
- `site/`: stratul de asamblare al site-ului de prezentare a componentelor, vezi [site/](../../site/), care construiește scheletul întregului site și insulele interactive pe baza [site.nt](../../site/site.nt) și a șabloanelor Pug

## Componente integrate

### Stiluri de bază

- [Badge](../../ui/Badge/): etichetă de tip insignă din sticlă lichidă
- [Bg](../../ui/Bg/): fundal de tip pânză mătăsos, cu lumină difuză, fără cusur
- [Btn](../../ui/Btn/): sistem unificat de butoane din sticlă lichidă
- [DocGrid](../../ui/DocGrid/)：stiluri de layout grilă pentru documente, cu două sau trei coloane
- [Hero](../../ui/Hero/)：stiluri de layout adaptiv pentru prim ecran al paginii de start
- [Lg](../../ui/Lg/): materiale de bază și jetoane de design din sticlă lichidă
- [Load](../../ui/Load/): animație circulară de încărcare pur CSS și container placeholder

### Componente interactive

- [Bar](../../ui/Bar/) bară de progres de încărcare din partea de sus, afișată cu întârziere
- [Back](../../ui/Back/): buton circular de întoarcere din sticlă mată
- [Box](../../ui/Box/): fereastră modală pop-up (suportă overlay, buton de închidere și închidere cu tasta Esc)
- [BoxMd](../../ui/BoxMd/) afișează documente Markdown multilingve într-o fereastră popup
- [Auth](../../ui/Auth/) gestionează sesiunile multiple de conturi, cu integrare la cerere pentru autentificare prin e-mail, telefon, furnizori terți, înregistrare și resetarea parolei
- [Captcha](../../ui/Captcha/) Integrare a captchă de tip click prin callback, cu suport pentru modul inline, fereastră popup și demonstrație offline
- [Captcha.api](../../ui/Captcha.api/) Integrare a captchă prin HTTP binar, cu exemplu de server Bun inclus
- [Card](../../ui/Card/): carduri și liste din sticlă mată, fără cusur
- [CmdTab](../../ui/CmdTab/)：container pentru comutarea între fila de linie de comandă și fila de sursă de instalare
- [Copy](../../ui/Copy/)：componentă buton cu pictogramă pentru copiere printr-un singur clic (cu notificare pop-up și resetare automată)
- [Http404](../../ui/Http404/) oferă o pagină 404 interactivă cu legătură de revenire
- [I18n](../../ui/I18n/)：buton de comutare între mai multe limbi și fereastră pop-up de selecție cu derulare virtuală
- [Input](../../ui/Input/)：câmp de introducere cu etichetă flotantă și efect de sticlă lichidă (compatibil cu RTL și stare de eroare)
- [InputCode](../../ui/InputCode/) trimite coduri de verificare și gestionează contorul de retrimitere per cont
- [InputPassword](../../ui/InputPassword/) câmp de parolă cu comutare între afișare și ascundere
- [Menu](../../ui/Menu/)：meniu de navigare lateral cu efect de sticlă mată
- [Nav](../../ui/Nav/)：bară de navigare transparentă, flotantă și fixată în partea de sus
- [NavMenu](../../ui/NavMenu/)：bară de navigare superioară responsivă și meniu tip sertar pentru dispozitive mobile
- Meniul de linkuri externe din bara de sus, cu suport pentru pictograme de platformă și acces direct printr-un singur link
- [Pop](../../ui/Pop/)：componentă ușoară de notificare pop-up cu efect de sticlă
- [Scroll](../../ui/Scroll/)：container ușor cu bară de derulare virtuală suprapusă
- [Search](../../ui/Search/)：componentă de căutare globală în panoul de comenzi (permite comutarea limbii fără reîncărcare)
- [DropMenu](../../ui/DropMenu/) desfășoară acțiuni printr-un buton triunghiular, cu suport pentru navigare cu tastatura și conteneoare derulabile
- [DropChoice](../../ui/DropChoice/) meniu derulant de tip selecție unică, cu o săgeată laterală stângă care indică opțiunea curentă
- [DropGrid](../../ui/DropGrid/) deschide un meniu de icoane cu așezare automată printr-un buton triunghiular
- [DropBar](../../ui/DropBar/) împachetează în meniu butoanele de icoane care nu încăpează în lățimea rândului
- [Select](../../ui/Select/)：selector derulant cu efect de sticlă lichidă (permite actualizarea dinamică a opțiunilor)
- [Side](../../ui/Side/)：panou tip sertar cu efect de sticlă mată, care se extinde spre stânga sau dreapta
- [Tab](../../ui/Tab/)：componentă pentru comutarea între file (permite colțuri concave fluide, actualizarea filelor și persistență)
- [TagFilter](../../ui/TagFilter/) filtrează cardurile de cronologie după etichete
- [Timeline](../../ui/Timeline/)：bară laterală de cronologie pentru blog, grupată pe ani, și meniu tip sertar pentru dispozitive mobile
- [Toast](../../ui/Toast/)：bară de notificare stivuită și ușoară (permite starea normală și de eroare)
- [Toc](../../ui/Toc/)：panou flotant cu cuprins care se derulează odată cu textul și evidențiază elementele

### Aranjarea conținutului

- [Code](../../ui/Code/)：container pentru afișarea codului în tonuri deschise, cu funcție de copiere printr-un singur clic
- [H1](../../ui/H1/)：antet centralizat cu gradient metalic
- [Md](../../ui/Md/): componentă ușoară și sigură de randare Markdown (cu buton de copiere pentru blocuri de cod hidratate)
- [O](../../ui/O/): subtitlu de secțiune cu inel albastru

### Active 3D

- [Logo3d](../../ui/Logo3d/)：logo 3D pentru pagina de start a site-ului oficial, cu efect de intrare înclinat, hover cu revenire elastică și redare la clic
- [Stage3d](../../ui/Stage3d/)：container de comutare între canvas 3D și imagine de rezervă statică
- [Text3d](../../ui/Text3d/)：randare de text 3D multilingv
- [TextReveal](../../ui/TextReveal/)：animație de dezvăluire pe litere și pe cuvinte
- [Word3d](../../ui/Word3d/)：text 3D sincronizat cu iconița

### Utilitare JS pure

- [$i18n](../../ui/$i18n/) încarcă pachetele de limbi, comută limba și abonează la modificările terminologiei; pentru detalii, vezi [runtime-urile multilingve](../../ui/$i18n/i18n/zh/README.md).

- [dom](../../ui/dom/) reutilizează noduri, evenimente și funcții de dezinstalare
- [ease](../../ui/ease/)：progresul animației, interpolare și funcții de easing
- [key](../../ui/key/): detectarea stării intrării de la tastatură și declanșarea pentru accesibilitate
- [lazyMount](../../ui/lazyMount/): montare lenească prin Intersection Observer pentru demonstrații sau module cu cost ridicat
- [link](../../ui/link/): interceptarea linkurilor de pe aceeași origine și marcarea linkurilor externe cu `_blank`
- [markdown](../../ui/markdown/): parser Markdown cu mașină de stări fără regex și filtru de securitate
- [math](../../ui/math/): compilator TeX către MathML, încărcat la cerere, fără regex
- [net](../../ui/net/)：configurează prefixul API al site-ului, funcțiile de transfer și callback-urile de eroare HTTP
- [outTap](../../ui/outTap/): ascultare clicuri în afara elementului
- [router](../../ui/router/) gestionează routing-ul pe client, încărcarea paginilor și comutarea vederilor
- [rx](../../ui/rx/): container reactiv minimalist pentru valori și abonamente derivate
- [scrollHide](../../ui/scrollHide/): ascunde la derulare în jos, afișează la derulare în sus
- [scrollSpy](../../ui/scrollSpy/): monitorizare derulare a poziției titlurilor din document
- [store](../../ui/store/): citire/scriere cheie-valoare cu persistență locală
- [textFit](../../ui/textFit/)：măsurare pe canvas offscreen și adaptare automată a mărimii fontului prin programare dinamică
- [textSegment](../../ui/textSegment/)：segmentare a textului pe cuvinte și pe grafeme
- [wgpu](../../ui/wgpu/)：primitive ușoare de runtime WebGPU și fragmente de shadere partajate

## Testare și verificare

Executând `bun test` în directorul rădăcină al depozitului se rulează suita completă de teste, acoperind:

- rescrierea în faza de compilare a `$i18n`, scanarea dependențelor, izolarea limitelor intrărilor din `demo/` și validarea `.nt`
- runtime pentru componente headless, parser Markdown/MathML fără regex și comutare multilingvistică în timp real
- construcție de distribuție în două etape (`dl` -> `pub` -> `add`), flux CLI și construcție site static independent de prezentare

## Configurare traducere

La execuția `webc tran` sau la pasarea `--tran` în comanda de construcție, se traduc intrările `.nt` și documentația prin [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Exemplu [i18n.nt](../../i18n.nt) din directorul rădăcină al depozitului:

```nt
-
  dir: ./**/i18n
  from: zh
-
  dir: site/doc
  from: zh
```

- `dir`: wildcard pentru directorul de scanat în vederea traducerii
- `from`: codul limbii sursă
- `to`: listă de coduri ale limbilor țintă; la omisiune, se traduce în toate limbile țintă integrate în instrument

Pentru descrierea interfețelor fiecărui subpachet și lista completă de parametri de linie de comandă, vezi [documentația CLI](../../pkg/cli/i18n/zh/README.md).
