# Interfície de construcció del lloc

Converteix la configuració del lloc, els documents Markdown, les demostracions de components i els recursos públics en un lloc estàtic desplegable, i genera a més illes interactives carregades sota demanda, paquets d'idioma, mapes del lloc i icones. Admet els tres modes `page`, `app` i `s3`.

Importa `init` des de `@webc.site/site` i passa-li el directori arrel del projecte. Cada crida a `init(cwd)` crea una tasca independent. Crida els mètodes `setXxx` que calgui i, a continuació, executa `await job.build()`. Per defecte, llegeix `site/site.nt` i el mode de construcció és `page`. Tots els mètodes de configuració retornen la tasca actual, de manera que es poden encadenar.

## Ús

La demostració prové de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/site/examples/basic.js):

```js
import { init } from '@webc.site/site'

// Construeix la sortida de pàgines estàtiques sense executar traduccions ni escriptura de l'historial
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
```

## Mètodes de tasca

### Entrada i modes de construcció

- `init(cwd = process.cwd())` crea una tasca de construcció independent.
- `setConf(path)` especifica el fitxer de configuració del lloc; si s'omet, es llegeix `site/site.nt`.
- `setSiteDir(dir)` especifica el directori del lloc; el valor predeterminat és `site`.
- `setUiDir(dir)` especifica el directori dels components; si s'omet, s'utilitza `ui_dir` o `ui` de la configuració.
- `setFromLang(lang)` especifica l'idioma d'origen; si s'omet, s'utilitza `from` o `zh` de la configuració.
- `setMode(mode)` selecciona `page`, `app` o `s3`; el valor predeterminat és `page`.
- `setOut(dir)` especifica el directori arrel de sortida. Si s'omet, s'utilitza `out` de la configuració. La sortida real es troba a `<out>/<mode>`, i en `s3` també a `www` dins d'aquest. La construcció neteja el directori de sortida del mode actual.
- `setCacheDir(dir)` especifica el directori arrel de la memòria cau. El valor predeterminat és `.cache/webc-site`.
- `setExt(ext)` estableix l'extensió de les rutes de pàgina. El valor predeterminat és una cadena buida. El mode `app` no afegeix mai cap extensió.
- `setImportmap(enable = true)` controla si s'utilitza el mapa d'importacions de la configuració. Està activat per defecte.
- `setExtensionless(enable)` controla si s'omet el sufix dels recursos estàtics. Si s'omet, s'utilitza el valor de la configuració. En `s3`, s'omet per defecte.
- `setTran(enable)` controla si s'anomena el callback de traducció abans de la construcció. Si s'omet, s'utilitza `tran` de la configuració.
- `setWriteHistory(enable = true)` controla si s'escriu l'historial de pàgines. Quan està desactivat, només es llegeix l'historial existent.

### Recursos estàtics

- `setCdnOut(dir)` estableix el directori de sortida dels recursos.
- `setCdnPrefix(prefix)` estableix el prefix de l'adreça dels recursos i completa la barra final si cal.
- `setSuffix(suffix)` especifica un sufix unificat. `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` i `setBinSuffix` sobreescriuen individualment el tipus de recurs corresponent.
- `setEmit(emit)` personalitza l'escriptura de recursos. `emit(buf, kind, ext, hash)` rep el contingut del recurs, el codi del tipus, el sufix i el hash del contingut, i retorna la clau del recurs. Si s'omet, s'escriu al directori de recursos. En el mode `s3`, també s'anomena `upload(key, buf, mime)`.
- `setConcurrency(n = 16)` estableix el nombre d'escriptures concurrents de recursos.

### Vista prèvia i callbacks

- `setPreview(enable)` inicia un servei local de vista prèvia després de la construcció.
- `setHost(host)` i `setPort(port)` especificen l'adreça i el port d'escolta de la vista prèvia. Si s'ometen, s'utilitzen `preview.host` i `preview.port` de la configuració.
- `setTranslate(translate)` registra la funció de traducció. Quan la traducció està activada, s'invoca `translate(conf)` abans de la construcció.
- `setPublish(publish)` registra la funció de publicació de components. En el mode `page`, s'invoca `publish(conf, cacheDir, version)`.

## Resultats de la construcció

`await job.build()` retorna el resum d'aquesta construcció:

- `mode`: mode de construcció actual.
- `out_dir` i `cdn_out_dir`: rutes absolutes del directori arrel del lloc i del directori de recursos estàtics.
- `comp_li`: llista de noms dels components que participen en la construcció.
- `lang_li`: llista d'idiomes de la construcció.
- `route_li`: llista de rutes de sortida de les pàgines, sense el prefix d'idioma.
- `lang_hash_li`: llista de hashes de recursos `[i18n_hash, data_hash]` per a cada idioma.
- `pfx_li`: prefixos de les quatre categories de recursos: `[asset, data, i18n, font]`.
- `font_math_key`: adreça de la tipografia matemàtica utilitzada en pàgines amb fórmules; si no hi ha fórmules, és una cadena buida.
- `emit_cnt` i `dedup_cnt`: quantitat de recursos escrits i després de la desduplicació.
- `page_count`: nombre de pàgines canòniques, sense incloure còpies per idioma ni pàgines de redirecció.
- `any_math`: indica si existeix alguna pàgina que requereixi carregar una tipografia matemàtica.
- `favicon_generated`: indica si s'ha regenerat la icona del lloc en aquesta construcció.
- Quan s'activa la vista prèvia, també es retornen `url` i `server`; per aturar el servidor, s'usa `server.stop()`.

## Configuració del lloc

La configuració predeterminada prové de `site/site.nt`. Camps bàsics:

```nt
url: https://webc.site
name: WebC
author: WebC
from: zh
out: dist/site
ui_dir: ui
pug: pug
view: view
i18n: i18n
entry: entry
history: history.csv
public: public
publish: publish.js
tran: false
doc_comp:
  - Code
  - H1
  - Md
  - O

preview:
  host: 127.0.0.1
  port: 4173

not_found:
  view: http404

css:
  - https://cdn.jsdmirror.com/npm/18s@0.2.26/_.css

math:
  font: https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css

md:
  href_base: https://atomgit.com/anydb/webc/blob/main/
  dir_base: https://atomgit.com/anydb/webc/tree/main/
  img_base: https://atomgit.com/anydb/webc/raw/main/
  ext_blank: true

favicon:
  src: logo.svg
  bg: #ffffff
  pad: 12
  name: WebC
  short_name: WebC
  theme: #db191f
```

- `url` és l'adreça arrel del lloc; `name` i `author` s'usen per a la metainformació de les pàgines.
- `from`, `out`, `ui_dir` i `ext` proporcionen valors predeterminats per a la construcció; poden ser sobreescrits pels mètodes de tasques.
- `pug`, `view`, `i18n`, `entry`, `history` i `public` són ubicacions relatives al directori del lloc o a l'arrel del projecte.
- `doc_comp` especifica els components utilitzats en els documents Markdown; per defecte, `Code`, `H1`, `Md` i `O`.
- `css` és una llista de fulls d'estil globals; el mode `app` els ignora.
- `math.font` és el full d'estil de tipografies que es carrega a les pàgines amb fórmules; `md` controla l'adreça base dels enllaços del document, l'índex i les imatges, així com el comportament dels enllaços externs en finestres noves.
- `favicon` controla el fitxer font de la icona del lloc, el color de fons, el marge, el nom i el color temàtic; el mode `app` no genera cap icona.
- `preview.host` i `preview.port` són els valors per defecte del servei de vista prèvia.
- `not_found.view` especifica la vista de la pàgina 404; si s'omet, es comprova si existeix `pug/404.pug`.

### Configuració de destinació i publicació

Els apartats `page`, `app` i `s3` sobreescriuen respectivament la configuració del mode corresponent; el mòdul JS assenyalat per `publish` exporta per defecte l'objecte `{ page, app, s3 }`, que es fusiona amb la configuració de destinació corresponent.

- `prefix` estableix el prefix de les adreces dels recursos estàtics; `page` utilitza `/a/` per defecte, i `s3` s'ha de configurar amb una adreça d'un
- `cdn_out` estableix el directori de sortida dels recursos estàtics, `suffix` estableix el sufix dels recursos i `ext` estableix l'extensió de la ruta de les pàgines.
- `extensionless` controla si s'omet el sufix dels recursos.
- `importmap` estableix el mapa de dependències externes. Els noms i les adreces han d'acabar amb `/` o bé cap ha d'acabar-hi. El mode `app` ha d'empaquetar totes les dependències prèviament i no pot conservar el mapa d'importació.
- `s3.upload` rep la clau del recurs, el contingut i el tipus MIME per carregar recursos estàtics. Si s'omet, només s'escriu al directori local.

### Navegació i encaminament

`nav` defineix els elements de navegació; cadascun inclou `key`, `href` i, opcionalment, `match`. `key` correspon a la clau de traducció, `href` és la ruta de sortida de la pàgina de destinació i `match` serveix per determinar si l'element actual està ressaltat.

`route` defineix l'origen i la sortida de les pàgines. Els camps de cada element són els següents:

- `src`: plantilla del fitxer d'origen, que admet `{lang}`, `{name}` i `{path}`. Si s'omet, es considera que només hi ha una pàgina de sortida.
- `out`: plantilla de la ruta de sortida; es poden utilitzar els mateixos mar
- `view`: nom de la vista de renderització, per defecte `doc`.
- `ignore`: llista de noms de fitxer o camins relatius a ignorar.
- `rss`: si s'estableix a `true`, s'afegeix l'RSS per defecte; també s'hi pot indicar el nom del canal.
- `back`: destinació de retorn, que inclou `out`, la clau de traducció `label` i `mode` (`all` o `mob`).
- `href_base`, `dir_base`, `img_base`: sobreescriu l'adreça base dels enllaços, dels directoris i de les imatges dels documents.
- `ext_blank`: sobreescriu si els enllaços externs s'obren en una finestra nova.

Les pàgines Markdown amb `publish: false` al Frontmatter s'ometen. Les pàgines s'ordenen de manera estable per la ruta de sortida i, per a una mateixa sortida, només es conserva la primera font coincident.

## Fitxers públics

El directori `public/` de l'arrel del projecte correspon a la ruta arrel del lloc web. Durant el desenvolupament, Rsbuild serveix els fitxers directament; en construir `page` i `s3`, es copien a l'arrel del lloc. L'`app` fora de línia no inclou aquests fitxers.

- La icona del lloc es llegeix per defecte de `site/logo.svg`; es pot especificar una ruta relativa al fitxer de configuració del lloc amb `favicon.src`. En construir, el fitxer d'origen es copia tal qual com a `public/favicon.svg` i es generen `favicon.ico`, PNG i el manifest de l'aplicació. El navegador llegeix la icona de la pestanya des de `/favicon.ico`.
- El servidor de desenvolupament vigila els fitxers d'origen de les icones. En desar-los, es regeneren automàticament les icones i es notifica la pàgina perquè es refresqui. Si l'SVG no es pot analitzar temporalment, es conserva la versió anterior de la icona i, un cop corregit, es continua actualitzant.
- El manifest de l'aplicació ofereix icones transparents i icones retallables de 192 i 512 píxels, respectivament. Les icones retallables i les icones tàctils d'Apple fan servir `favicon.bg` com a color de fons. `favicon.pad` indica el marge d'un sol costat sobre un llenç de 64 unitats, per defecte 12. Les icones retallables han de deixar com a mínim 14, per garantir que les quatre cantonades del dibuix quadrat també quedin dins de la [zona segura circular](https://www.w3.org/TR/appmanifest/#icon-masks).
- Es commet el fitxer d'origen de la icona, la configuració del lloc i els fitxers públics mantinguts manualment. Les icones i el manifest de l'aplicació generats automàticament dins de `public/` no cal commetre'ls; els noms de fitxer es troben al `.gitignore` de l'arrel del projecte.
- En la primera engegada es crea el `robots.txt` que falti; després es conserven les modificacions manuals. Si el domini canvia, actualitzeu també l'adreça del mapa del lloc que hi apareix.
- Els fitxers de verificació de domini es poden col·locar a `public/`. El mapa del lloc i l'RSS es generen a partir de les rutes i no cal mantenir-los manualment.

## Exportacions auxiliars

En importar per ruta també s'exposen les interfícies auxiliars de construcció següents:

- `confLoad(options)` de `@webc.site/site/conf.js`: els paràmetres inclouen `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `ext`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless`, `importmap`, i retorna la configuració del lloc normalitzada.
- `@webc.site/site/dev.js` exporta per defecte la funció d'engegada del servidor de desenvolupament, amb paràmetres `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `ext`, `cache_dir`, `port`, `host`.
- `routeScan(conf)` de `@webc.site/site/route.js`: retorna `{ comp_li, lang_li, page_li }`.
- `publicCopy({ public_dir, out_dir, worker_file })` de `@webc.site/site/public.js` copia els fitxers públics i construeix el Service Worker; `faviconWatch(conf, cache_dir, reload)` vigila els fitxers d'origen de les icones.
- `historyRead(csv_path)` de `@webc.site/site/history.js` llegeix l'historial de pàgines; `historySync(csv_path, item_li, cwd, now_iso?)` fusiona i escriu l'historial.
- L'[eina de línia d'ordres](https://www.npmjs.com/package/@webc.site/cli) ja té configurades les devolucions de trucada de traducció i de publicació de components.
