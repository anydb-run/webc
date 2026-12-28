# @webc.site/3d

Eina de línia d'ordres per a actius 3D de WebC: compressor WGSL, carregador de Rspack i benchmark de verificació WebGPU. Sense dependències en temps d'execució; el navegador no requereix decodificació.

La previsualització de components i la construcció del lloc comparteixen la mateixa lògica de compressió de shaders. El punt d’entrada de la previsualització es genera en memòria, sense escriure cap script temporal. El script utilitza el compressor mitjançant l’exportació per defecte `import pack from '@webc.site/3d'`.

## Instal·lació i compressió automàtica

Instal·leu-lo com a dependència de desenvolupament opcional:

```sh
bun i -D @webc.site/3d
```

Un cop el projecte tingui instal·lat `@webc.site/3d`, `@webc.site/rsbuild` utilitzarà automàticament `@webc.site/3d/loader.js` durant la compilació en producció per comprimir tots els fitxers `*.wgsl.js`; els llocs on no s'ha instal·lat aquest paquet no es veuen en absolut afectats.

## Línia d'ordres

- `webc-3d mesh <directori d'actius...>`: comprova els índexs generats, els límits de segments i la compatibilitat amb Safari, sense necessitat d'obrir el navegador
- `webc-3d pack <shader.wgsl.js> [-o <out>]`: comprimeix el shader i mostra el volum raw / gzip / Brotli i la ràtio de compressió
- `webc-3d check <shader.wgsl.js...>`: utilitza `--browser chrome|webkit|safari|both|all` per seleccionar el navegador (per defecte `chrome`; `both` correspon a `chrome` sense interfície gràfica i `webkit` fora de pantalla), compila simultàniament l'expansió i la compressió, i surt amb un codi d'estat no nul si hi ha errors o avisos
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]`: llegeix el `bench.js` de la directòria d'actius i mesura la mida dels shaders, el temps d'inicialització i el temps de CPU i WebGPU
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]`: exporta captues de pantalla de cada fase segons el `bench.js`; quan s'especifica `--diff`, imprimeix una estadística de l'error de píxels
- `webc-3d preview <assetDir> [-p 3200]`: inicia un servei de previsualització en temps real amb alternança de fons clar/escur i indicador de la taxa de fotogrames
- `webc-3d audit <target>`: inspecciona una directòria de compilació o una URL; per defecte utilitza `chrome` sense interfície gràfica; amb `--browser webkit` executa WebKit fora de pantalla a macOS i amb `--browser both` executa els dos motors sense interfície gràfica; utilitza `--paths` per especificar les pàgines, `--viewports` per especificar els portals i `--wait` per especificar els mil·lisegons d'espera un cop la pàgina està llesta; la pàgina d'inici amb títols tridimensionals verifica el contrast dels glifs un cop acaba el contorn (el mode d'URL no pot capturar errors inicials de càrrega)
- `webc-3d verify ui/Captcha3d -o /tmp/captcha-check` Accepta el component directament, saltant-se la construcció del lloc i l’auditoria de pàgines. Per veure l’animació per separat, executeu `webc-3d preview ui/Captcha3d` i feu clic a la pantalla per reproduir-la. El fitxer `bench.js` del component permet especificar l’alçada mitjançant `cssHeight` i generar bytes d’exemple a Bun amb `fixture()`; a continuació, `poseMake(data)` del navegador rep aquest exemple.
- `webc-3d verify <directòria de compilació> <directòries d'actius...> -o <directòria de sortida>`: abans de la lliuració, verifica les mallas, els shaders, les proves de rendiment, els fotogrames clau i les pàgines reals; en el mateix cicle reutilitza un únic navegador sense interfície gràfica o una finestra d'automatització de Safari i els allibera en finalitzar, en produir un error o en rebre un senyal d'interrupció; per defecte utilitza els dos motors sense interfície gràfica `both` (`chrome` + `webkit` fora de pantalla) i només obre una finestra real de Safari quan s'especifica explícitament `--browser safari` o `all`; admet `WEBC_SAFARI_DRIVER=mcp` per cridar el conductor MCP del sistema i `WEBC_SAFARI_DRIVER=tp` per validar només la versió de vista prèvia tècnica; en cas d'error retorna un codi d'estat no nul
- El codi font del conductor de `webkit` fora de pantalla es troba a `native/webkit/`; la primera vegada que s'executa, compila automàticament amb `zig cc` (amb `/usr/bin/clang` com a retrocessió) i emmagatzema el resultat a `.cache/webkit-runner`
- Quan l'automatització de Safari no està autoritzada, l'eina només intenta una autorització no interactiva; si no hi ha permisos o es requereix una contrasenya, mostra un error directament

## Restriccions dels shaders

- Utilitzeu només identificadors en anglès, constants decimals de coma flotant i comentaris de línia; els comentaris en bloc fan que la compressió falli
- Conserveu els noms d'entrada (`vertex`, `fragment`, `flatVertex`, `flatFragment`, `compute`), els noms de propietat i les components de vector
- Un cop modifiqueu les regles de compressió, useu `webc-3d check` i `webc-3d shot --diff` per verificar la equivalència en la compilació i el renderitzat
