# WebC · Cadrul de componente web

Un sistem minimalist, fără framework, pentru componente web funcționale și o suită de instrumente pentru generarea statică a site-urilor multilingve.

Fiecare modul este stocat într-un director independent, care conține codul sursă, stilurile, intrările multilingve și punctele de acces pentru previzualizare. Poate fi generat ca un produs ESM nativ, fără dependențe npm, care poate fi descărcat și modificat direct sau importat printr-o adresă online.

Compilatorul folosește [Yuku](https://www.npmjs.com/package/yuku) pentru a identifica și rescrie apelurile `$i18n`. În faza de dezvoltare, termenii sunt selectați după numele cheii; la publicare, după indice; la schimbarea limbii, textul interfeței se actualizează pe loc.

## Începere rapidă

Instalați instrumentul global de linie de comandă (este necesară mai întâi instalarea [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

Inițializați site-ul, creați componente, previzualizați local, importați componente publice la cerere și construiți site-ul static:

```sh
# Inițializează un nou site în directorul spațiului de lucru (clonează/actualizează concurent webc și skill și creează automat legături simbolice)
webc init my-site

# Crearea unui schelet nou pentru componentă
webc new Alert

# Porniți previzualizarea site-ului de prezentare sau a unei singure componente (accesați http://127.0.0.1:3000)
webc dev
webc dev Copy

# Descărcați componentele publice și dependențele acestora în ext/webc (fără a modifica package.json)
webc add Copy Toast

# Construiți un pachet de componente independent în doi pași (dist/dl conține codul sursă descărcabil, dist/pub este pentru import online și pachete npm)
webc dl
webc pub

# Construiți și previzualizați site-ul static
webc site --preview
```

Puteți, de asemenea, să importați direct în browser sau în codul front-end produsul construit în al doilea pas (componentele pur stilistice se importă doar pentru efectele secundare):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

Când dezvoltați în depozitul sursă WebC:

```sh
bun i
bun dev
bun test
```

## Navigare în documentație

Începere rapidă:

- [Crearea și dezvoltarea unui site](./start/init.md): instalarea instrumentelor, inițializarea site-ului, responsabilitățile directoarelor și comenzile de dezvoltare locală
- [Configurarea site-ului și organizarea documentației](./start/site.md): rutarea în `site.nt`, gruparea prin `index.nt` și `name.md` și suprascrierea șabloanelor
- [Reutilizarea componentelor și gestionarea legăturilor simbolice](./start/add.md): reutilizarea componentelor publice prin legături simbolice cu `webc add` și transmiterea dependențelor

Dezvoltarea componentelor:

- [Fluxul de dezvoltare a componentelor](./guide/dev.md): arhitectura de reutilizare pe patru niveluri, crearea prin generator, scrierea logicii și procesul de validare
- [Stiluri și specificații de design fără cusur](./guide/styl.md): sistemul de bază `Lg`/`Bg`/`Btn`, prevenirea conflictelor de clase și specificația sticlei lichide
- [Ghid pentru scrierea și depanarea demonstrațiilor](./guide/demo.md): previzualizare fără backend, multilingvism la cerere, actualizare în timp real și listă de verificare pentru validarea în browser
- [Multilingvism în timpul compilării și specificații pentru documentație](./guide/i18n.md): formatul intrărilor, macro-ul `$i18n`, actualizarea dinamică a surselor de date și traducerea automată cu `webc tran`
- [Pagina componentelor](../../ui/): parcurgeți toate modulele publicate și demonstrațiile interactive în timp real

Construire și colaborare:

- [Distribuirea componentelor în doi pași și importul online](./ship/pack.md): `webc dl`, `webc pub`, importul prin URL online și compilarea independentă a intrărilor
- [Construirea și implementarea site-urilor statice](./ship/deploy.md): cele trei moduri `page`, `s3` și `app`, generarea indexului și verificările pre-deploy
- [Colaborarea cu inteligența artificială și specificațiile Skill](./ship/skill.md): integrarea automată a `webc.skill`, lista de specificații și bucla închisă de colaborare

## Structura pachetului și directoarele

- [@webc.site/3d](../../pkg/3d/): compresor de shader-e WGSL, încărcător Rspack și instrument de verificare WebGPU; consultați [documentația instrumentelor 3D](../../pkg/3d/i18n/zh/README.md) pentru detalii
- [@webc.site/cli](../../pkg/cli/): generator, depanare, traducere, distribuire în doi pași, descărcare de componente și linie de comandă pentru construirea site-urilor; consultați [documentația liniei de comandă](../../pkg/cli/i18n/zh/README.md) pentru detalii
- [@webc.site/compile](../../pkg/compile/): compilator de arbori sintactici pentru `$i18n`, scaner de dependențe și validator de pachete de limbaj `.nt`
- [@webc.site/pugc](../../pkg/pugc/): compilator de șabloane izomorfe Pug, care generează HTML pentru server și module DOM incrementale pentru browser
- [@webc.site/rsbuild](../../pkg/rsbuild/): plugin pentru [Rsbuild](https://rsbuild.dev/) care integrează verificarea Stylus, generatorul de pornire și conversia compilată a `$i18n`
- [@webc.site/site](../../pkg/site/): motor pentru site-uri statice și sub-pachete multilingve, bazat pe Pug și Markdown; consultați [interfața de construire a site-ului](../../pkg/site/i18n/zh/README.md) pentru detalii

Responsabilitățile directoarelor:

- `ui/<nume-modul>/`: toate modulele de prim rang care pot fi referite și descărcate independent, împărțite în instrumente JS pur (camelCase), stiluri de bază (PascalCase, puncte de intrare pur stilistice cu efecte secundare) și componente interactive/de layout/3D (PascalCase, incluzând `demo/` și `i18n/<limbă>/`). Lista completă se găsește pe [pagina componentelor](../../ui/).
- `site/`: stratul de asamblare al site-ului de prezentare, care, pe baza [site.nt](../../site/site.nt) și a șabloanelor Pug, asamblează scheletul întregului site și insulele interactive.

## Specificații Skill pentru inteligența artificială

Depozitul comun de specificații `webc.skill` conține reguli rafinate destinate agenților de programare. Fie că se execută `webc init my-site`, fie că se rulează `bun i` pe un sit derivat (declanșând `webc hook install`), se clonează sau se actualizează în paralel directoarele părinte `../webc` și `../skill`, iar legăturile simbolice relative se creează automat. Lista completă a specificațiilor și fluxul de colaborare se regăsesc în [Colaborarea cu AI și specificațiile Skill](./ship/skill.md). Înainte de dezvoltare, rulați [`./misc/compList.js`](../../misc/compList.js) în directorul rădăcină WebC pentru a vedea componentele existente.

## Testare și verificare

Rulați `bun test` și `bun run check` în directorul rădăcină al depozitului pentru a acoperi rescrierea `$i18n` în timpul compilării, izolarea frontierelor de dependențe, rularea componentelor fără cap, parserele Markdown/MathML, construirea prin distribuire în doi pași și construirea site-urilor statice. Pentru utilizarea traducerii și implementării, consultați [Multilingvism în timpul compilării și specificații pentru documentație](./guide/i18n.md), [Construirea și implementarea site-urilor statice](./ship/deploy.md) și [documentația liniei de comandă](../../pkg/cli/i18n/zh/README.md).
