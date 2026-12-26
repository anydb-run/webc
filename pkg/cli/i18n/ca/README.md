# @webc.site/cli

Eina de línia d'ordres `webc`, encarregada de la generació d'encabs de components, la depuració amb actualització en calent, la construcció en dues etapes de components web independents, la sincronització de components basada en Git i en enllaços simbòlics de camins relatsius, la compilació de traduccions multilingües i la construcció de llocs web estàtics de mostra.

Cada subcomanda també s'exporta com a mòdul segons el camí i es pot cridar programàticament des d'uno script de Node o Bun.

## Instal·lació

Instal·leu l'eina global de línia d'ordres (cal instal·lar primer [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Ús

Creeu i previsualitzeu un sol component o una mostra completa del lloc:

```sh
# Genera un component, els estils, les entrades de traducció i la plantilla de demostració a ui/Alert
webc new Alert

# Inicia el servidor de desenvolupament de la mostra completa de la biblioteca
webc dev

# Inicia el servidor de depuració per a un sol component
webc dev Copy
```

Construcció en dues etapes de components independents o sincronització de components enllaçats simbòlicament des del repositori `webc` del directori pare.

```sh
# Primer pas: compila ui/ en un component descarregable, llegible, amb rutes relatives i sense dependències npm (dist/dl)
webc dl

# Segon pas: genera a partir de dist/dl els artefactes comprimits i importables mitjançant URL en línia per a la publicació a CDN/npm (dist/pub)
webc pub

# Clona o actualitza ../webc al directori pare, escaneja les referències del projecte i enllaça simbòlicament els components i les seves dependències transitives a ext/webc
webc add

# Enllaça simbòlicament explícitament un component especificat, o omés git pull per reutilitzar el repositori local
webc add Copy --no-pull
```

Tradueix i construeix el lloc d'exhibició o el paquet lingüístic:

```sh
# Verifica la sintaxi .nt i executa una traducció incremental mitjançant @i18n.site/sdk
webc tran

# Només compila els paquets de llengua a dist/i18n
webc i18n

# Construeix un lloc d'exhibició independent (exporta simultàniament el paquet de components en línia de /c/ i els paquets lingüístics de demostració amb càrrega mandrògament per component); es pot iniciar una vista prèvia local
webc site --preview
```

## Paràmetres de línia d'ordres

### `new <name>`

La primera lletra determina el tipus de generador. Els directoris existents no es sobrescriuran.

- `webc new motionCurve` utilitza la nomenclatura camelCase i genera el punt d'entrada de script pur `_.js` i el `i18n/<from>/README.md` amb publicació retardada.
- `webc new Alert` utilitza la nomenclatura PascalCase i genera el punt d'entrada del component, l'estil, la documentació explicativa, l'entrada del lèxic de components i una demostració independent.

- `<name>`: paràmetre posicional obligatori, nom del component
- `--ui-dir`: directori arrel de la biblioteca de components, per defecte `ui`
- `--from`: codi de l'idioma d'origen, per defecte `zh`
- `--cat`: escriu el nom de la categoria a `site/compGroup.js` (camelCase minúscul; per defecte, `cat_js`)

### `check`

Executa de forma unificada la comprovació d'unitats d'estil, el guàrdia de normes estàtiques del repositori, la validació de l'enllaç simbòlic `ext/webc` (si existeix, es valida contra el directori pare `../webc/ui`) i `knip`. En cas d'error, surt amb un codi d'estat no nul.

### `dev [comp]`

Inicia un servidor de desenvolupament per a la depuració aïllada d'un sol component o per al lloc d'exhibició.

- `[comp]`: nom opcional del component; si s'omet, s'inicia el servei de mostra de tot el lloc
- `--ui-dir`: directori arrel de la biblioteca de components, per defecte `ui`
- `--site-dir`: directori del codi font del lloc de presentació, per defecte `site`
- `--conf, -c`: Ruta del fitxer de configuració del lloc; per defecte, llegeix `<site-dir>/site.nt`
- `--from`: codi de l'idioma d'origen, per defecte `zh`
- `--port`: port de depuració Web, per defecte `3000`
- `--host`: adreça d'escolta, per defecte `127.0.0.1`

### `dl`

Primer pas de construcció: compila el directori del component en un directori ESM independent, llegible i sense dependències npm (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, el temps d'execució compartit `_/` i `manifest.json`).

- `--ui-dir`: directori arrel de la biblioteca de components, per defecte `ui`
- `--from`: codi de l'idioma d'origen, per defecte `zh`
- `--out`: directori de sortida, per defecte `dist/dl`
- `--tran`: executa una traducció incremental amb `tran` abans de la construcció, per defecte `false`

### `pub`

Segon pas de construcció: llegeix únicament el directori de sortida `dl` i genera un paquet de publicació de dues capes, amb un directori arrel que conté `<Comp>.js` comprimit (CSS integrat, `svg/<hash>.js` desdoblats i sense duplicats, i `i18n/<Comp>/<lang>.js` per a cada component) i el subdirectori `dl/`.

- `--dl`: directori de resultats del primer pas de construcció, per defecte `dist/dl`
- `--out`: directori de sortida del paquet de publicació, per defecte `dist/pub`
- `--name`: nom del paquet generat a `package.json`, per defecte `@webc.site/ui`
- `--ver`: especifica el número de versió del paquet; si s'omet, llegeix `package.json` del directori de treball actual o recorre a `0.1.0`

### `add [comp..]`

Al directori pare del projecte amfitrió, es clona o s'actualitza per avantciment el repositori `webc` (per defecte `../webc`), s'escaneja el codi font del projecte i les vistes integrades activades a `site.nt`, i es creen enllaços simbòlics de camins relatsius a `ext/webc` per als components necessaris i les seves dependències transitives. Si l'espai de treball té canvis sense commit o està sense connexió, es conserva la còpia local i es continua la sincronització dels enllaços simbòlics.

- `[comp..]`: argument posicional opcional; quan s'omet, s'escaneja automàticament les referències del projecte; quan s'especifica, es creen enllaços simbòlics per als components indicats i les seves dependències transitives
- `--ext, --out`: directori de components externs objectiu, per defecte `ext/webc`
- `--from`: especifica directament un directori `ui` local, omet `git clone` i `git pull`
- `--repo`: adreça del repositori Git utilitzada en clonar `webc`, per defecte `https://atomgit.com/anydb/webc.git`
- `--site-dir`: directori de configuració i entrada del lloc per escanejar les vistes integrades activades, per defecte `site`
- `--pull` / `--no-pull`: si s'ha d'executar `git pull` quan el repositori `webc` ja existeix al directori pare, per defecte `true`
- `--list`: llista els components enllaçats simbòlicament i el seu estat
- `--check`: comprova si hi ha enllaços simbòlics pèrduos, trencats o en conflicte, i surt amb estat no nul en cas d'anomalia
- `--prune`: neteja els enllaços simbòlics que ja no són referenciats pel codi font del projecte ni per dependències transitives

Els components multilingües depenen de `$i18n/_.js` mitjançant imports relatius. `webc dl` compila l'entrada del component, els mòduls JS auxiliars referenciats per l'entrada i el macro `$i18n` a `default.js`. `webc add` enllaça automàticament aquest mòdul i les seves dependències transitives; per enllaçar-lo individualment, utilitzeu `webc add '$i18n'`; després de publicar al CDN, el fitxer corresponent és `$i18n.js`.

### `site [mode]`

Seleccioneu el mode de construcció amb `webc site app`, `webc site page` o `webc site s3`. Si s'omet el mode, es construeix `page`. Dins del repositori, podeu utilitzar `bun site` en lloc de `webc site`.

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev.html
    zh/doc/dev.md
    llms.txt
    zh/llms.txt
    sitemap.xml
    zh/sitemap.xml.gz
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
```

- `app` és adequat per a WebView en dispositius mòbils. L'entrada utilitza rutes en el format `#/zh/doc/dev`. Les dades de la pàgina, les demostracions, els termes i les dependències de codi s'agrupen en un únic fitxer JS. Les fulles d'estil s'incrusten dins del paquet i s'utilitzen les tipografies del sistema. Les interfícies de negoci continuaran sent proporcionades per l'aplicació.
- `page` desplega la carpeta sencera de `page/` a l'arrel del lloc. El servidor ha de mapejar `/zh/doc/dev` a `/zh/doc/dev.html`. Les navegacions internes carreguen el JSON sota demanda. Es mantenen la pàgina 404, el RSS, el mapa del lloc, les icones i el paquet de components de `/c/`.
- `s3` només es construeix a la memòria. El domini de recursos proporciona els recursos amb hash i el contingut de `<hash>.md`, mentre que el lloc principal proporciona les pàgines web, els índexs i el mapa del lloc. El domini de recursos ha de permetre la lectura entre dominis des del lloc principal. La pàgina d'inici utilitza `index.html`; les altres pàgines utilitzen directament claus d'objecte com `zh`, `zh/doc/dev`, etc. Els enllaços antics `/zh/` redirigeixen amb un codi 301 a `/zh`, conservant els paràmetres de consulta.

Tots dos modes en línia publiquen [llms.txt](https://llmstxt.org/) i `sitemap.xml` al directori arrel del lloc. El model selecciona l'idioma a partir de `/llms.txt` i després busca el contingut principal en Markdown corresponent a `/zh/llms.txt`. Els motors de cerca només cal que enviïn `/sitemap.xml`, que inclou els fragments gzip de cada idioma. L'adreça del contingut principal de `page` té un format com `/zh/doc/dev.md`, mentre que l'adreça del contingut principal de `s3` es compon de `s3.prefix` i del nom del fitxer. Assegureu-vos que el contingut principal sigui accessible públicament.

Escriviu les configuracions de publicació a `site/site.nt`, on `url` s'utilitza per generar adreces canòniques i enllaços absoluts a l'índex.

```nt
url: https://webc.site
out: dist/site
from: zh

lang:
  default: en
  order:
    - en
    - zh

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out` especifica el directori arrel de sortida de `page` i `app`. `from` especifica l'idioma origen utilitzat per escanejar pàgines i traduir.
- `lang.default` és l'idioma que s'utilitza quan l'idioma del visitant no coincideix; per defecte és `en` i ha de ser un idioma admes pel lloc; `lang.order` especifica l'ordre de prioritat del menú d'idiomes.
- Quan la traducció d'una pàgina publicada falta, està buida o està marcada com a esborrany, la construcció llista totes les mancales d'una sola vegada i conserva el directori de publicació anterior.
- `page.prefix` especifica la ruta dels recursos, que per defecte és `/a/`. Si es canvia a `/static/`, els recursos també s'escriuran a `page/static/`.
- A `s3.prefix`, introduïu el domini i la ruta dels recursos independents. Abans de publicar, substituïu el domini d'exemple. Si s'estableix `s3.extensionless` a `false`, es conservaran les extensions originals dels diferents tipus de fitxers.
- `page` pot establir `cdn_out` per especificar un directori de sortida de recursos independent. El directori de sortida es resol respecte del directori de treball i es neteja durant la construcció; utilitzeu un directori dedicat.
- Establir `tran: true` al nivell superior permet executar una traducció incremental abans de la construcció local. El mode S3 només llegeix les traduccions existents.

`publish.js` i `site.nt` es troben al mateix directori i es carreguen durant la construcció. L’exemple següent fa que Page inclogui les dependències i que S3 carregui des de jsDelivr una versió específica de `lang`. Si Page també utilitza el mateix mapa, afegiu `page: { importmap }` a l’objecte d’exportació.

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- Les claus d'`importmap` poden coincidir exactament amb un mòdul o bé amb subrutes mitjançant un prefix de paquet que acabi en `/`. Els valors dels mapes de prefix també han d'acabar en `/`. Si no s'indica cap mapa, s'utilitza l'empaquetament de dependències locals. App sempre agrupa les dependències.
- Configureu `s3.publish(assets, pages)` a `publish.js`. El compilador recull el catàleg complet a la memòria i espera que el callback de publicació finalitzi. Dos grups d'objectes utilitzen la ruta com a clau i `[Buffer, tipus MIME]` com a valor. Sense cap callback configurat, només es compila.
- S3 genera i comprimeix l'HTML per llengua. Les pàgines carreguen els estils, el mapa d'importacions i els scripts de negoci a través de la ruta fixa `/B.js`. Els enllaços multilingües s'escriuen al mapa del lloc.
- En el moment de publicar, configureu `Content-Type` segons el tipus d'objecte. Primer, carregueu els recursos de hash. En la primera connexió, escriviu primer `B.js` i, després, la pàgina normal i la pàgina d'inici. En publicacions posteriors, canvieu `B.js` després de la pàgina d'inici. Configureu `Cache-Control: no-store` per a `/B.js` i feu que el CDN i els fils de treball del servidor ometin la memòria cau.
- `webc site s3 --preview` serveix pàgines i recursos estàtics directament des de la memòria, ometent el callback de publicació. Excepte la ruta arrel, les adreces amb barra a la final redirigeixen amb 301 a l'adreça sense barra final, conservant els paràmetres de consulta.
- El nom dels recursos es deriva del resum criptogràfic del contingut final. El constructor processa primer els fitxers referenciats, després reescriu les referències i calcula el resum dels fitxers de nivell superior. Si la fragmentació genera un cicle, la construcció falla i es mostra la cadena de referències.

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` o `-c` especifica el fitxer de configuració del lloc; per defecte, es llegeix `site/site.nt`.
- `--preview` inicia un servei de vista prèvia després de la construcció. L'adreça d'escolta es determina mitjançant `preview.host` i `preview.port`.

### `i18n`

Escaneja tots els termes dels components del directori i compila per generar paquets de llengua agrupats per mòdul de component en mode de desenvolupament o per hash de contingut en mode de producció.

- `--dir`: matriu de directoris a escanejar, per defecte `['ui']`
- `--from`: codi de llengua d'origen de retrocés, per defecte `zh`
- `--mode`: mode de compilació, admet `prod` i `dev`, per defecte `prod`
- `--suffix`: sufí del nom del fitxer del paquet de producció; si es configura com a cadema buida, s'emet un nom de hash sense extensió, per defecte `.js`
- `--out`: directori de sortida local, per defecte `dist/i18n`
- `--s3`: puja els paquets de llengua de producció a l'emmagatzematge d'objectes i escriu l'enllaç retornat a `lang_map`, per defecte `false`
- `--tran`: crida `tran` per traduir els termes abans de la compilació, per defecte `false`
- `--include-demo`: si inclou els termes del directori `demo`, per defecte `false`

### `tran`

Primer valida la sintaxi i les variables d'interpolació de `.nt` d'un nivell amb [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) i després crida [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) per traduir els termes i la documentació.

- `--dir`: matriu de directoris per traduir; si és buida i existeix `i18n.nt`, s'executa segons les regles del fitxer de configuració
- `-c, --conf`: especifica la ruta del fitxer de configuració de la tasca
- `--from`: codi de la llengua d'origen, per defecte `zh`
- `-t, --to`: especifica la matriu de codis de llengua objectiu, admet separació per comes o paràmetres repetits
- `--api-conf`: ruta del fitxer de configuració de la interfície del model (per defecte llegeix `I18N_API_CONF` o el directori de configuració del sistema `i18n.site/api.nt`)
- `-j, --jobs`: límit màxim de concorrencia global per a la traducció
- `--theirs`: quan hi ha marcadors de conflicte de Git, dóna prioritat al costat de fusió, per defecte `false`
- `--purge`: buida la memòria cau de traduccions del directori objectiu i surt, sense sol·licitar la interfície de traducció, per defecte `false`
- `--check`: executa la validació estructural de `.nt` abans de traduir; es pot ometre amb `--no-check`, per defecte `true`
- `--plain`: forçar la sortida del progrés de traducció per línia; per defecte, la barra de progrés es refresca automàticament al terminal; per defecte, `false`
- `--quiet`: desactivar la sortida del progrés de traducció en temps real; per defecte, `false`
- `--retry`：Nombre de passes de reintento de retraducció automàtica en cas de fallades parcials de fitxers, per defecte `3`

## Interfície de programació

Cada mòdul de subcomanda es troba a `@webc.site/cli/cmd/`. La funció exportada per defecte rep un objecte d'opcions o arguments per posició; els noms dels paràmetres corresponen a la forma snake_case de les opcions de línia d'ordres.

- `cmd/new.js`: `new(name, cwd = process.cwd(), ui_dir = 'ui', from_lang = 'zh')`, genera el directori del component i en retorna la ruta absoluta.
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, cache_dir, port, host })`, amb `comp` buit per defecte, `port` en `3000` i `host` en `127.0.0.1`. Retorna `{ web, url }`; el mode de lloc sencer inclou també `conf` normalitzat.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })`, per defecte l'output és `dist/dl` i retorna `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })`, per defecte llegeix `dist/dl` i genera l'output a `dist/pub`; el nom del paquet és `@webc.site/ui` i retorna `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`: `add(name_li = [], { cwd, ext, from, repo, site_dir, pull, spawnFn })`, clona o actualitza el repositori `webc` del directori pare i enllaça per camí relatiu els components i dependències transitives, retorna `{ created, skipped, repo, action }`; també exporta `addCheck(cwd, ext_dir, from)`, `addPrune(cwd, ext_dir, from, site_dir)` i les constants d'estat `ST_OK`, `ST_WRONG`, `ST_REAL`, `ST_BROKEN`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`, per defecte escaneja `['ui']`, utilitza el mode `prod` i genera l'output a `dist/i18n`; retorna `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Si `clear` és veritable, retorna `{ cleared }`; altrament, retorna els resultats de traducció de l'SDK. `on_progress(ev)` rep esdeveniments de progrés que inclouen els camps `kind`, `done`, `total`, `hit`, `fail`, `out` i `msg`. El mòdul també exporta `progressRender(plain, out)`, que retorna una funció de retorn per renderitzar el progrés.
- `cmd/site.js`: `site(cwd)` retorna una tasca de construcció del lloc web amb les funcions de retorn de traducció i de publicació de components ja configurades; es poden continuar afegint configuracions en cadena i, finalment, cridar `build()`.

Els valors per defecte de les opcions es concentren a `@webc.site/cli/const.js`, inclosos `DEFAULT_UI_DIR`, `DEFAULT_SITE_DIR`, `DEFAULT_EXT_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_PKG`, `DEFAULT_WEBC_REPO`, `DEFAULT_SUFFIX` i `DEFAULT_RETRY`.

## Fitxer de configuració

### Configuració de la tasca de traducció `i18n.nt`

En executar `webc tran` sense especificar `--dir`, es cerca `i18n.nt` al directori de treball:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: ruta del directori `i18n` a escanejar o patró de comodí
- `from`: codi de la llengua d'origen
- `to`: llista de codis de llengua objectiu; si s'omet, es tradueix a totes les llengües admeses

La configuració de la interfície del model `api.nt`, el llistat de termes `i18n.term.nt` i el mecanisme de memòria cau de traduccions es gestionen de forma unificada per [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

### Variables d'entorn per a la pujada a l'emmagatzematge d'objectes

En executar `webc i18n --s3`, els paquets d'idioma es carreguen segons el resum del contingut mitjançant [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up). L'opció `--suffix` determina si s'escriuen objectes amb extensió o sense.
