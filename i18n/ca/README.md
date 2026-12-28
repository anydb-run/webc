# webc

Sistema minimalista de components web funcionals sense marcs i cadena d'eines de construcció.

Cada component emmagatzema el codi font, els estils, les entrades multilingües i l'accés a la vista prèvia en un directori independent; durant la fase de construcció, permet generar productes ESM nadius sense cap dependència de npm, que es poden descarregar i modificar directament o importar en línia mitjançant una URL amb `import`.

Basat en [oxc-parser](https://www.npmjs.com/package/oxc-parser), transforma les crides de `$i18n` en temps de compilació; en desenvolupament, recuperació de termes pel nom de la clau; en producció, recuperació de termes pel subíndex de la matriu; en canviar d'idioma, actualització in situ del text de la interfície sense recarregar la pàgina.

Durant el desenvolupament, les entrades es carreguen sota demanda per component i admeten actualització en calent; tant els paquets publicats de manera independent com les demostracions dels components carreguen mandrosament els paquets de llengua corresponents; el text principal de tot el lloc es fusiona per llengua en fitxers de resum de contingut, que es poden carregar opcionalment a un emmagatzematge d'objectes o escriure en un directori local.

## Guia de desenvolupament

- [Procés de desenvolupament de components](./dev.md): arquitectura reutilitzable de quatre capes, creació amb l'eina de paleta, escriptura de la lògica i procés d'acceptació
- [Normativa d'estils i disseny sense interrupcions](./styl.md): sistema bàsic `Lg`/`Bg`/`Btn`, prevenció de conflictes de noms de classe i normativa de vidre líquid
- [Guia per escriure i depurar demostracions](./demo.md): vista prèvia sense backend, multilingüisme sota demanda, actualització en calent i llista de comprovació per al navegador
- [Normativa multilingüe i de documentació en temps de compilació](./i18n.md): format de les entrades, macro `$i18n`, actualització reactiva de fonts de dades dinàmiques i traducció

## Instal·lació

Instal·leu l'eina de línia d'ordres globalment (primer cal instal·lar [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

Quan desenvolupeu a partir del codi font d'aquest repositori, després d'instal·lar les dependències podeu executar-lo ràpidament mitjançant l'script:

```sh
bun i
bun dev
bun test
```

## Ús

Creeu un component, inicieu la vista prèvia del lloc de presentació, construeixeu en dos passos un paquet de component independent i descarregueu-lo al projecte consumidor:

```sh
# Crea la paleta per a un component nou
webc new Alert

# Inicia la vista prèvia del lloc amb tots els components (accediu-hi des del navegador a http://127.0.0.1:3000)
webc dev

# Inicia la depuració aïllada d'un sol component (accediu-hi des del navegador a http://127.0.0.1:3000)
webc dev Copy

# Construeix i visualitza localment un lloc estàtic independent (HTML + Islands + paquets de llengua de demostració carregats mandrosament)
webc site --preview

# Primer pas: construeix a dist/dl un component descarregable, llegible i sense dependències de npm
webc dl

# Segon pas: construeix a dist/pub un paquet de dues capes amb referències d'URL en línia i publicació a npm
webc pub

# Descarrega els components i les seves dependències des d'un CDN o d'un directori local cap a ext/webc, sense cap descàrrega per npm (sense modificar package.json)
webc add Copy Toast
```

També es pot importar directament a través d'una URL en línia, al navegador o al codi del costat del client, els productes de compilació del pas dos (els components purament d'estil només s'importen com a efectes secundaris):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## Estructura del paquet

- [@webc.site/3d](../../pkg/3d/): compressor de shaders WGSL, carregador de Rspack i eina de referència de validació WebGPU; vegeu la [documentació de eines 3D](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): eina de línia d'ordres que integra la paleta, la depuració, la traducció, la construcció en dos passos, la descàrrega sense npm i el paquetatge de llocs estàtics
- [@webc.site/compile](../../pkg/compile/): compilador d'arbres de sintaxi abstracte per a `$i18n`, explorador de dependències d'importació i validador de compilació de paquets de llengua `.nt`
- [@webc.site/pugc](../../pkg/pugc/): Compilador de plantilles Pug que genera funcions de renderització HTML per al servidor i mòduls de DOM incremental per al navegador
- [@webc.site/rsbuild](../../pkg/rsbuild/): connector de [Rsbuild](https://rsbuild.dev/) que integra la validació de Stylus, el generador d'arrencada compartida i la conversió de compilació de `$i18n`
- [@webc.site/site](../../pkg/site/): motor d'empaquetat de subpaquets per a llocs estàtics i demostracions basat en Pug i Markdown; vegeu [interfície de construcció del lloc](../../pkg/site/i18n/zh/README.md)

## Directoris de components

- `ui/<nom del mòdul>/`: tots els mòduls de primera classe que es poden referenciar i descarregar de manera independent es distribueixen directament dins de [ui/](../../ui/):
  - Utilitats JS pures (nomenació en minúscula camelCase, com [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/), etc.): per defecte només contenen `_.js` i `i18n/<idioma>/README.md` (els mòduls que requereixen prova interactiva com `dom` també poden incloure `demo/`), sense `_.styl`
  - Components d'estil bàsics (classe `style`, nomenclatura PascalCase): només contenen `_.styl` i un punt d'entrada d'efectes secundaris `_.js` sense cap exportació JS (importa els seus propis estils i els estils bàsics dependents), que es referencia directament mitjançant `import 'https://.../Load.js'`
  - Components interactius i de maquetació (classe `ui`, nomenclatura PascalCase): inclouen `_.js`, `_.styl`, `i18n/<idioma>/README.md` i `demo/`, i exporten interfícies de muntatge de funcions pures
  - `i18n/<llengua>/_.nt`: entrades clau-valor distribuïdes en una sola capa, amb compatibilitat per a interpolació de plantilles mitjançant [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
  - `demo/`: accés independent a la vista prèvia i entrades específiques de demostració a `demo/i18n/<llengua>/_.nt`; quan es construeixen els paquets de components `dl`/`pub` i els paquets de llengua del lloc principal, s'aïllen automàticament i no s'empaqueten a la pàgina d'inici
- `site/`: capa de muntatge del lloc de presentació de components; vegeu [site/](../../site/), que construeix l'esquelet complet del lloc i les illes interactives a partir de [site.nt](../../site/site.nt) i plantilles Pug

## Components integrats

### Estils bàsics

- [Badge](../../ui/Badge/): etiqueta de distintiu de vidre líquid
- [Bg](../../ui/Bg/): fons de llenç suau, sedós i sense costures
- [Btn](../../ui/Btn/): sistema unificat de botons de vidre líquid
- [DocGrid](../../ui/DocGrid/)：Estils de disseny en graella per a documents de dues o tres columnes
- [Hero](../../ui/Hero/): estils de disposició adaptativa de la primera pantalla de la pàgina d'inici
- [Lg](../../ui/Lg/): materials bàsics i fitxes de disseny de vidre líquid
- [Load](../../ui/Load/): animació de càrrega en anell purament CSS i contenidor de reserva

### Components interactius

- [Bar](../../ui/Bar/) Barra de programa de càrrega superior amb aparició diferida
- [Back](../../ui/Back/): botó circular de retrocés amb efecte de vidre esmerilat
- [Box](../../ui/Box/): finestra modal emergent (admet pantalla d'ocultació, botó de tancament i tancament amb Esc)
- [BoxMd](../../ui/BoxMd/) Mostra documents Markdown multilingües en una finestra emergent
- [Auth](../../ui/Auth/) Gestiona sessions multicoma; integració opcional d'inici de sessió per correu, mòbil, tercers, registració i restabliment de contrasenya
- [Captcha](../../ui/Captcha/) Integra el codi de verificació Xingyun Feixing mitjançant una funció de retorn, compatible amb incorporació inline, finestres emergents i demostració fora de línia
- [Captcha3d](../../ui/Captcha3d/) Renta la bola de cristall i els patrons de partícules del codi de verificació
- [Card](../../ui/Card/): targetes i llistes de vidre esmerilat sense costures
- [CmdTab](../../ui/CmdTab/)：Contenedor per alternar entre la línia d'ordres i les pestanyes de fonts d'instal·lació
- [Copy](../../ui/Copy/)：Component de botó amb icona per copiar amb un sol clic (amb consell emergent i reinici automàtic)
- [Http404](../../ui/Http404/) Ofereix una pàgina 404 interactiva amb enllaç de retrocés
- [I18n](../../ui/I18n/)：Botó per canviar d'idioma i finestra emergent de selecció amb desplaçament virtual
- [Input](../../ui/Input/)：Camp d'entrada de vidre líquid amb etiqueta flotant (compatible amb RTL i estat d'error)
- [InputCode](../../ui/InputCode/) Envia codis de verificació i gestiona el recompte de reenviament per compte
- [InputPassword](../../ui/InputPassword/) Camp de contrasenya amb commutació entre visualització i ocultació
- [Menu](../../ui/Menu/)：Menú de navegació lateral amb efecte de vidre esmerilat
- [Nav](../../ui/Nav/)：Barra de navegació transparent flotant fixada a la part superior
- [NavMenu](../../ui/NavMenu/)：Barra de navegació superior adaptativa i menú desplegable per a dispositius mòbils
- [LinkMenu](../../ui/LinkMenu/) Menú d'enllaços externs de la barra superior, amb suport per a icones de plataforma i accés directe a un sol enllaç
- [Pop](../../ui/Pop/)：Component lleuger de consell emergent flotant amb efecte de vidre
- [Scroll](../../ui/Scroll/)：Contenedor lleuger amb barra de desplaçament virtual superposada
- [Search](../../ui/Search/)：Component de cerca global per al tauler d'ordres (compatible amb el canvi d'idioma sense actualitzar la pàgina)
- [DropMenu](../../ui/DropMenu/) Desplega accions amb un botó triangular; suporta navegació per teclat i contenedors de desplaçament
- [DropChoice](../../ui/DropChoice/) Menú desplegable de selecció única amb fletxa a l'esquerra que indica l'opció actual
- [DropGrid](../../ui/DropGrid/) Desplega un menú d'ícones amb disposició automàtica mitjançant un botó triangular
- [DropBar](../../ui/DropBar/) Recol·liga els botons d'ícones que no caben a la línia en un menú segons l'amplada de la línia
- [Select](../../ui/Select/)：Selector desplegable de vidre líquid (compatible amb l'actualització dinàmica de les opcions)
- [Side](../../ui/Side/)：Panell desplegable de vidre esmerilat que apareix des de l'esquerra o la dreta
- [Tab](../../ui/Tab/)：Component per canviar entre pestanyes (compatible amb cantons còncaus sense interrupcions, actualització de pestanyes i persistència)
- [TagFilter](../../ui/TagFilter/) Filtra targetes de línia temporal per etiqueta
- [Timeline](../../ui/Timeline/)：Barra lateral de línia temporal de blocs agrupats per anys i menú desplegable per a dispositius mòbils
- [Toast](../../ui/Toast/)：Barra lleugera de notificacions apilades (compatible amb els estats normal i d'error)
- [Toc](../../ui/Toc/)：Panel flotant de taula de continguts que es desplaça amb el text i destaca els elements corresponents

### Maquetació del contingut

- [Code](../../ui/Code/)：Contenedor per mostrar codi amb fons clar i copiar amb un sol clic
- [H1](../../ui/H1/)：Títol centrat amb degradat metàl·lic
- [Md](../../ui/Md/)：Component lleuger i segur per renderitzar Markdown (amb botó per copiar blocs de codi hidratats)
- [O](../../ui/O/)：Subtítol de secció amb cercle blau

### Actius 3D

- [Logo3d](../../ui/Logo3d/): logotip 3D de la pàgina d'inici del lloc web, amb transició de tall oblic d'entrada, efecte de rebrot en passar-hi el cursor i repetició en fer-hi clic
- [Stage3d](../../ui/Stage3d/): contenidor per alternar entre el llenç 3D i la imatge estàtica de substitució
- [Text3d](../../ui/Text3d/): renderitzat de text tridimensional multilingüe
- [TextReveal](../../ui/TextReveal/): animació d'aparició lletra a lletra i paraula a paraula
- [Word3d](../../ui/Word3d/): logotip tridimensional sincronitzat amb la icona

### Eines només amb JS

- [$i18n](../../ui/$i18n/) Carrega paquets d'idioma, canvia d'idioma i subscriu canvis d'entrades; vegeu [temps d'execució multilingüe](../../ui/$i18n/i18n/zh/README.md).

- [dom](../../ui/dom/) Reutilització de nodes, esdeveniments i funcions de desmuntatge
- [ease](../../ui/ease/): progrés de l'animació, interpolació i funcions de suavitzat
- [key](../../ui/key/)：Detecció de l'estat d'entrada del teclat i activació accessible
- [lazyMount](../../ui/lazyMount/)：Càrrega diferida mitjançant intersecció del viewport per a demostracions o mòduls d'alt cost
- [link](../../ui/link/)：Intercepció d'enllaços del mateix domini i marcatge `_blank` per a enllaços externs
- [markdown](../../ui/markdown/)：Analitzador Markdown basat en una màquina d'estats sense expressions regulars i filtre de seguretat
- [math](../../ui/math/)：Compilador de TeX a MathML sense expressions regulars, carregat sota demanda
- [net](../../ui/net/): configuració del prefix d'API del lloc, la funció de transport i el callback d'error HTTP
- [outTap](../../ui/outTap/)：Escolta els clics fora d'un element
- [router](../../ui/router/) Gestiona l'enrutament del client, la càrrega de pàgines i el canvi de vistes
- [rx](../../ui/rx/)：Contenedor reactiu mínim per a valors i subscripcions derivades
- [scrollHide](../../ui/scrollHide/)：Amaga en desplaçar-se cap avall i mostra en desplaçar-se cap amunt
- [scrollSpy](../../ui/scrollSpy/)：Escolta el desplaçament per detectar la posició dels títols del document
- [store](../../ui/store/)：Lectura i escriptura de claus i valors persistents localment
- [textFit](../../ui/textFit/): mesura en llenç fora de pantalla i adaptació dinàmica de la mida de la lletra mitjançant programació dinàmica
- [textSegment](../../ui/textSegment/): segmentació de text per paraules i grafemes
- [wgpu](../../ui/wgpu/): primitives lleugeres del temps d'execució de WebGPU i fragments de shaders compartits

## Proves i validació

Executeu `bun test` al directori arrel del repositori per executar el conjunt complet de proves, que cobreix:

- `$i18n` reescrit durant la compilació, escaneig de dependències, aïllament dels límits de les entrades de `demo/` i validació de `.nt`
- Execució en temps d'execució de components sense cap, analitzadors Markdown/MathML sense expressions regulars i canvi d'idioma en temps real
- Construcció de distribució en dos passos (`dl` -> `pub` -> `add`), flux de CLI i construcció d'un lloc d'exhibició estàtic independent

## Configuració de traducció

Quan executeu `webc tran` o afegiu `--tran` al comandament de construcció, es tradueixen les entrades `.nt` i la documentació mitjançant [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Exemple de [i18n.nt](../../i18n.nt) al directori arrel del repositori:

```nt
-
  dir: ./**/i18n
  from: zh
-
  dir: site/doc
  from: zh
```

- `dir`：Patró comodí per al directori de traduccions a escanejar
- `from`：Codi de l'idioma d'origen
- `to`：Llista de codis d'idiomes de destinació; si s'omet, es tradueix a tots els idiomes de destinació integrats a l'eina

Per a la descripció de les interfícies de cada subpaquet i la llista completa de paràmetres de la línia d'ordres, consulteu la [documentació de CLI](../../pkg/cli/i18n/zh/README.md).
