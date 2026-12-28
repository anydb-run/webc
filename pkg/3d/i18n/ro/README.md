# @webc.site/3d

Unelte de linie de comandă pentru active 3D WebC: compresor WGSL, încărcător Rspack și validare cu benchmark WebGPU. Fără dependențe la runtime, nicio decodificare necesară în browser.

Previzualizarea componentelor și construirea site-ului partajează aceeași logică de compresie a shaderelor. Punctul de intrare pentru previzualizare este generat în memorie, fără a scrie scripturi temporare. Scriptul utilizează compresorul prin exportul implicit `import pack from '@webc.site/3d'`.

## Instalare și comprimare automată

Se instalează ca dependență de dezvoltare opțională:

```sh
bun i -D @webc.site/3d
```

Dacă proiectul are instalat `@webc.site/3d`, `@webc.site/rsbuild` va folosi automat `@webc.site/3d/loader.js` pentru a comprima toate fișierele `*.wgsl.js` la build-ul de producție; site-urile care nu au instalat acest pachet nu sunt afectate deloc.

## Linia de comandă

- `webc-3d mesh <director_resurse...>`: verifică indexul generat, granițele de segmentare și compatibilitatea cu Safari, fără a deschide un browser
- `webc-3d pack <shader.wgsl.js> [-o <out>]`: comprimă șaderul și afișează dimensiunile raw / gzip / Brotli și raportul de comprimare
- `webc-3d check <shader.wgsl.js...>`: utilizează `--browser chrome|webkit|safari|both|all` pentru a selecta browserul (implicit `chrome`, `both` = headless `chrome` + offscreen `webkit`), compilează simultan varianta dezvoltată și cea comprimată; iese cu un cod de ieșire nenul dacă există erori sau avertismente
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]`: citește `bench.js` din directorul de active și măsoară volumul shaderelor, timpul de inițializare, timpul de procesare pe CPU și pe WebGPU
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]`: exportă capturi de ecran pentru fiecare etapă conform `bench.js`; la specificarea `--diff`, afișează statistici ale erorii de pixeli
- `webc-3d preview <assetDir> [-p 3200]`: pornește un serviciu de previzualizare în timp real cu comutare între fundal deschis/închis și afișarea ratei de cadre
- `webc-3d audit <target>`: verifică un director de build sau un URL; implicit utilizează headless `chrome`, cu `--browser webkit` rulează WebKit offscreen pe macOS, cu `--browser both` rulează ambele motoane headless; folosește `--paths` pentru pagini, `--viewports` pentru viewport-uri, `--wait` pentru așteptarea în milisecunde după gata; paginile principale cu titluri tridimensionale verifică contrastul glifurilor după finalizarea conturării (în modul URL, erorile de încărcare inițială nu pot fi capturate)
- Rulați `webc-3d verify ui/Captcha3d -o /tmp/captcha-check` pentru a valida direct componenta, omătând construcția site-ului și auditul paginilor. Pentru a viziona separat animația, rulați `webc-3d preview ui/Captcha3d` și faceți clic pe cadru pentru redare. Fișierul `bench.js` al componentei permite specificarea înălțimei prin `cssHeight`; prin `fixture()` se generează biți de exemplu în Bun, iar `poseMake(data)` din browser primește acel exemplu.
- `webc-3d verify <director de build> <directoare de active...> -o <director de ieșire>`: verificări pre-livrare pentru mesh-uri, shadere, teste de referință, keyframe-uri și pagini reale; în aceeași rundă se reutilizează un singur browser headless sau o fereastră de automatizare Safari, eliberată la final, eroare sau semnal de întrerupere; implicit utilizează headless dual engine `both` (`chrome` + offscreen `webkit`), deschide o fereastră Safari reală doar când se specifică explicit `--browser safari` sau `all`; suportă `WEBC_SAFARI_DRIVER=mcp` pentru apelarea driverului MCP de sistem și `WEBC_SAFARI_DRIVER=tp` pentru validarea separată a versiunii de preview tehnic; la eșec, iese cu un cod nenul
- Sursa driverului offscreen `webkit` se găsește în `native/webkit/`; la prima rulare se compilează automat cu `zig cc` (fallback: `/usr/bin/clang`) și se cachează în `.cache/webkit-runner`
- Când automatizarea Safari nu este autorizată, instrumentul încearcă doar autorizarea fără interacțiune; la permisiuni insuficiente sau la solicitarea unei parole, generează o eroare directă

## Constrângeri ale șaderului

- Se folosesc doar identificatori în engleză, constante float zecimale și comentarii pe linie; comentariile pe bloc vor face comprimarea să eșueze
- Se păstrează numele intrărilor (`vertex`, `fragment`, `flatVertex`, `flatFragment`, `compute`), numele proprietăților și componentele vectoriale
- După modificarea regulilor de comprimare, folosiți `webc-3d check` și `webc-3d shot --diff` pentru a valida echivalența compilării și a imaginii
