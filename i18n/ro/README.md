# webc

Sistem de componente funcționale, fără framework, și lanț de unelte de construcție, care acoperă Web și Lynx.

Fiecare componentă este stocată într-un director propriu, conținând sursa, stilurile, intrările i18n și intrarea de previzualizare; etapa de construcție suportă generarea de artefacte ESM native, fără dependințe npm, descărcabile și modificabile direct sau importabile prin URL online `import`.

Pe baza [oxc-parser](https://www.npmjs.com/package/oxc-parser), apelurile `$i18n` sunt rescrise la compilare în accesări ale pachetului de limbi după indicele pozițional; la schimbarea limbii, textele interfeței se actualizează pe loc, fără reîncărcarea paginii.

În faza de dezvoltare, intrările se încarcă la cerere pe componentă, cu suport de actualizare caldă; pachetele publicate independent încarcă la cerere limba corespunzătoare pe componentă; construcția întregului site leagă intrările pe limbi în fișiere cu hash de conținut, opțional încărcate în stocare obiect sau scrise într-un director local.

## Instalare

Instalare globală a utilitarului de linie de comandă (necesită preinstalarea [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Utilizare

Creeare componentă, lansare previzualizare site de showcase, construire în două etape a pachetelor de componente independente și descărcare într-un proiect consumator:

```sh
# Creare scaffold componentă nouă
webc new Alert

# Lansare previzualizare site de showcase cu toate componentele
webc dev

# Lansare depanare izolată a unei singure componente (opțional: activare flux de depanare Lynx)
webc dev Copy --lynx

# Pasul 1: construire componente lizibile, fără dependințe npm, descărcabile, în dist/dl
webc dl

# Pasul 2: generare din dist/dl a pachetelor pe două niveluri – referințe prin URL online și publicare npm – în dist/pub
webc pub

# Descărcare fără npm a componentelor și dependențelor lor din CDN sau director local în src/ui (fără modificare package.json)
webc add Copy Toast -o src/ui

# Construire resurse de producție pentru site întreg și pachete de limbi cu hash de conținut
webc build --target all
```

Se pot importa direct în browser sau în cod frontend, prin URL online, artefactele construite la pasul 2:

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## Structura pachetelor

- [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli): utilitar de linie de comandă, integrează scaffold, depanare, traducere, construire în două etape, descărcare fără npm și împachetare a site-ului integral
- [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile): compilator AST pentru `$i18n`, scaner de dependențe importate și validator de compilare a pachetelor de limbi `.nt`
- [@webc.site/i18n](https://www.npmjs.com/package/@webc.site/i18n): gestionare stare multilingvă, bus global între instanțe, difuzare între taburi și încărcător runtime pe ambele capete
- [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild): plugin [Rsbuild](https://rsbuild.dev/) pentru configurare unificată a construcției Web și [Lynx](https://lynxjs.org/) și middleware pentru site-ul de showcase
- [@webc.site/web](https://www.npmjs.com/package/@webc.site/web): primitive pentru manipulare native de noduri în browser, injectare de stiluri, legare de evenimente, clipboard și scrollbar virtual
- [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx): primitive de noduri aliniate pe ambele capete, bazate pe Element PAPI Lynx, și punte dublu-între fire principal și de fundal
- [@webc.site/rx](https://www.npmjs.com/package/@webc.site/rx): containere minime de valori reactive prin funcții pure și primitive de subscripție derivată

## Directorul unei componente

Fiecare componentă se află sub `ui/<nume_componentă>/` și conține, autointern, toate resursele runtime și de documentație:

- `_.js`: intrarea principală a componentei, exportă funcția de montare `(dom, ...args) => unmount`
- `_.styl`: stiluri [Stylus](https://stylus-lang.com/), scrise în scopul clasei rădăcină a componentei, fără `@import` între componente
- `i18n/<limbă>/_.nt`: intrări cheie-valori plate pe un singur nivel, cu suport de interpolare de șabloane [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
- `i18n/<limbă>/README.md`: documentația componentei, titlul din prima linie servind ca rezumat în indexul site-ului de showcase
- `demo/`: intrare de previzualizare independentă, ignorată automat la construirea pachetelor de descărcare standalone

## Componente integrate

- [Box](https://atomgit.com/anydb/webc/tree/main/ui/Box): card-container cu etichetă și descriere pe mai multe rânduri
- [Copy](https://atomgit.com/anydb/webc/tree/main/ui/Copy): buton de copiere cu un singur click, cu indicator de stare și resetare automată
- [I18n](https://atomgit.com/anydb/webc/tree/main/ui/I18n): selector de limbă în format dropdown
- [Scroll](https://atomgit.com/anydb/webc/tree/main/ui/Scroll): container de scrollbar plutând personalizată, multiplatformă
- [Tab](https://atomgit.com/anydb/webc/tree/main/ui/Tab): panou de file cu comutare de stare
- [Toast](https://atomgit.com/anydb/webc/tree/main/ui/Toast): notificare ușoară de sus, cu închidere automată, înlocuire pe coadă și ieșire prin apăsarea Escape

## Configurarea traducerii

La executarea `webc tran` sau trecerea `--tran` în comanda de construcție, intrările `.nt` și documentația se traduc prin [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Exemplu `i18n.nt` din rădăcina depozitului:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: wildcard pentru directorul de scanat pentru traducere
- `from`: codul limbii sursă
- `to`: listă de coduri ale limbilor țintă; omisă, se traduce în toate limbile țintă încorporate în utilitar

Pentru documentația interfațelor fiecărui subpachet și lista completă de argumente ale liniei de comandă, consultați documentația [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli).
