# @webc.site/cli

Eina de línia d'ordres `webc` encarregada de la generació d'armadures de components, la depuració amb actualització en calent, la construcció en dos passos de components Web independents, la descàrrega i instal·lació de components sense npm, la compilació de traduccions multilingües i la construcció de llocs d'exhibició estàtics.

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

Executeu `webc add api` per instal·lar la configuració predeterminada de les sol·licituds del lloc, els codis de verificació i les finestres emergents d'inici de sessió. Cada mòdul implicat en la inicialització conserva el seu propi `default.js`; si es torna a instal·lar després de modificar-lo localment, aquests canvis es mantindran. L'ús de `--force` sobrescriurà les modificacions locals. Vegeu [Inicialització de tot el lloc](https://webc.site/zh/ui/api) per a més detalls.

Construeix en dos passos un component independent i el descarrega al directori de destinació.

```sh
# Primer pas: compila ui/ en un component descarregable, llegible, amb rutes relatives i sense dependències npm (dist/dl)
webc dl

# Segon pas: genera a partir de dist/dl els artefactes comprimits i importables mitjançant URL en línia per a la publicació a CDN/npm (dist/pub)
webc pub

# Descarrega Copy i els seus components dependents des del CDN npm predeterminat a src/ui (sense modificar package.json)
webc add Copy

# Descarrega només els idiomes necessaris i personalitza la font o el directori de sortida
webc add I18n --lang zh,en -o public/ui --src https://example.com/c/Copy.js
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

Genera una armadura de component purament funcional al directori de component especificat i crea alhora `i18n/<from>/README.md`, `i18n/<from>/_.nt`, `demo/_.js`, `demo/_.styl` i `demo/i18n/<from>/_.nt`.

- `<name>`: paràmetre posicional obligatori, nom del component
- `--ui-dir`: directori arrel de la biblioteca de components, per defecte `ui`
- `--from`: codi de l'idioma d'origen, per defecte `zh`

### `dev [comp]`

Inicia un servidor de desenvolupament per a la depuració aïllada d'un sol component o per al lloc d'exhibició.

- `[comp]`: nom opcional del component; si s'omet, s'inicia el servei de mostra de tot el lloc
- `--ui-dir`: directori arrel de la biblioteca de components, per defecte `ui`
- `--site-dir`: directori del codi font del lloc de presentació, per defecte `site`
- `--conf, -c`: Ruta del fitxer de configuració del lloc; per defecte, llegeix `<site-dir>/site.nt`
- `--from`: codi de l'idioma d'origen, per defecte `zh`
- `--ext`: Sobreescriu l'extensió de les rutes del lloc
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

### `add <comp..>`

Descarrega components sense dependències npm i les seves dependències transitives des dels artefactes `dl` del primer pas fins al directori de destinació, sense modificar el `package.json` de l'host; manté `cache.csv` al directori de sortida per protegir els fitxers modificats manualment localment (si es detecta una modificació local, s'omet per defecte i no es sobrescriu).

- `<comp..>`: paràmetre posicional obligatori; admet noms de components (`Copy`), noms qualificats de paquets (`@scope/pkg@ver/Comp`) o URL en línia
- `--from, --src`: Origen del component; admet noms de paquets npm, directoris locals o adreces HTTP remotes; per defecte, `@webc.site/ui`
- `-o, --out`: directori de destinació d'escriptura, per defecte `src/ui`
- `--lang`: especifica una llista de codis d'idiomes a descarregar (l'idioma d'origen es conserva sempre; si s'omet, es descarreguen tots els idiomes disponibles)
- `--force`: sobrescriu forçosament els fitxers modificats manualment localment que ja hi hagi, per defecte `false`

Els components multilingües depenen de `$i18n/_.js` mitjançant importacions relatives. `webc dl` compila l'entrada del component, els mòduls JS auxiliars referenciats des de l'entrada i les macros `$i18n` de `default.js`. `webc add` instal·la automàticament aquest mòdul; per instal·lar-lo per separat, s'utilitza `webc add '$i18n'`. Un cop publicat en un CDN, correspon a `$i18n.js`.

### `site [mode]`

Seleccioneu el mode de construcció amb `webc site app`, `webc site page` o `webc site s3`. Si s'omet el mode, es construeix `page`. Dins del repositori, podeu utilitzar `bun site` en lloc de `webc site`.

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev/index.html
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
  s3/
    www/
      index.html
      zh/doc/dev/index.html
      favicon.svg
      robots.txt
      sitemap.xml
    assets/<hash>
    mime.json
```

- `app` és adequat per a WebView en dispositius mòbils. L'entrada utilitza rutes en el format `#/zh/doc/dev`. Les dades de la pàgina, les demostracions, els termes i les dependències de codi s'agrupen en un únic fitxer JS. Les fulles d'estil s'incrusten dins del paquet i s'utilitzen les tipografies del sistema. Les interfícies de negoci continuaran sent proporcionades per l'aplicació.
- `page` desplega tot el directori `page/` al directori arrel del lloc. Per defecte, cada ruta genera un `index.html` dins del directori corresponent; en accedir a `/zh/doc/dev` es pot llegir el document pre-renderitzat. Els enllaços interns carreguen els fitxers JSON segons calgui. Es conserven les pàgines 404, els fitxers RSS, el mapa del lloc, les icones i el paquet de components de `/c/`.
- `s3` primer carrega els objectes del directori `assets/` a un domini de recursos independent segons el `Content-Type` especificat a `mime.json` i, a continuació, publica `www/`. El domini de recursos ha de permetre que el lloc principal hi llegeixi dades des de dominis diferents, i l'àmbit de les cookies del lloc principal ha d'excloure aquest domini. Els fitxers HTML i SEO es mantenen al lloc principal.

Escriviu la configuració de publicació a `site/site.nt`; en canviar de mode, només cal passar el nom del mode.

```nt
out: dist/site
ui_dir: ui
from: zh
publish: publish.js

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out` és el directori arrel de sortida compartit pels tres modes. `ui_dir` especifica el directori de la biblioteca de components, i `from` indica l'idioma d'origen.
- `page.prefix` especifica la ruta dels recursos, que per defecte és `/a/`. Si es canvia a `/static/`, els recursos també s'escriuran a `page/static/`.
- A `s3.prefix`, introduïu el domini i la ruta dels recursos independents. Abans de publicar, substituïu el domini d'exemple. Si s'estableix `s3.extensionless` a `false`, es conservaran les extensions originals dels diferents tipus de fitxers.
- En tots dos modes web es pot configurar `ext: .html` per conservar l'extensió de les pàgines, i `cdn_out` per especificar un directori de sortida de recursos independent. El directori de sortida es resol respecte del directori de treball i es neteja durant la construcció; utilitzeu-hi un directori específic.
- En configurar `tran: true` al nivell superior, s'executa una traducció incremental abans de la construcció; per defecte, aquesta opció està desactivada.

`publish` apunta a un fitxer de configuració JS situat al mateix directori que `site.nt` i es carrega durant la construcció. L'exemple següent fa que Page agrupi les dependències i que S3 carregui una versió concreta d'`icode` des de jsDelivr. Si Page també utilitza el mateix mapa, afegiu `page: { importmap }` a l'objecte d'exportació.

```js
const importmap = {
  '@i18n.site/icode/': 'https://cdn.jsdelivr.net/npm/@i18n.site/icode@0.1.5/'
}

export default {
  s3: { importmap }
}
```

- Les claus d'`importmap` poden coincidir exactament amb un mòdul o bé amb subrutes mitjançant un prefix de paquet que acabi en `/`. Els valors dels mapes de prefix també han d'acabar en `/`. Si no s'indica cap mapa, s'utilitza l'empaquetament de dependències locals. App sempre agrupa les dependències.
- Per defecte, només es guarden els fitxers al disc. Per carregar-los durant la construcció, afegiu a la configuració `s3` del fitxer JS la funció `async upload(key, buf, mime)`. Escriviu `buf` tal com és en l'objecte corresponent a `prefix + key` i establiu el `Content-Type` com a `mime`. El constructor espera que es completi la càrrega; si falla, cal llançar una excepció. El valor retornat no influeix en la denominació.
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
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, ext, cache_dir, port, host })`, per defecte `comp` és buit, `port` és `3000` i `host` és `127.0.0.1`. Retorna `{ web, url }`; en el mode de lloc web complet també inclou un `conf` normalitzat.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })`, per defecte l'output és `dist/dl` i retorna `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })`, per defecte llegeix `dist/dl` i genera l'output a `dist/pub`; el nom del paquet és `@webc.site/ui` i retorna `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`: `add({ comp_li, cwd, from, out, lang_li, force, fetchFn, cdn_li })`, per defecte la font és `@webc.site/ui` i l'output és `src/ui`. `fetchFn` permet substituir les sol·licituds de xarxa, i `cdn_li` especifica la llista d'amfitrions del CDN. Retorna `{ comp_li, written_li, skipped_li, kept_li, pkg_path, pkg_added, pkg_upgraded, out_dir }`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`, per defecte escaneja `['ui']`, utilitza el mode `prod` i genera l'output a `dist/i18n`; retorna `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Si `clear` és veritable, retorna `{ cleared }`; altrament, retorna els resultats de traducció de l'SDK. `on_progress(ev)` rep esdeveniments de progrés que inclouen els camps `kind`, `done`, `total`, `hit`, `fail`, `out` i `msg`. El mòdul també exporta `progressRender(plain, out)`, que retorna una funció de retorn per renderitzar el progrés.
- `cmd/site.js`: `site(cwd)` retorna una tasca de construcció del lloc web amb les funcions de retorn de traducció i de publicació de components ja configurades; es poden continuar afegint configuracions en cadena i, finalment, cridar `build()`.

Els valors predeterminats de les opcions es concentren a `@webc.site/cli/const.js` i inclouen `DEFAULT_UI_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_DEST`, `DEFAULT_PKG`, `DEFAULT_SUFFIX` i `DEFAULT_RETRY`.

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
