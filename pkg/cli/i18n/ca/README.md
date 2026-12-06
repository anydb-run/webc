# @webc.site/cli

L'eina de línia d'ordres `webc`, encarregada de generar plantilles de components, depuració amb actualització en calent, construcció en dos passos de components Web independents, descàrrega i instal·lació de components sense dependències npm, compilació de traduccions multilingües i empaquetat de producció per a Web i Lynx.

Cada subcomanda també s'exporta com a mòdul segons el camí i es pot cridar programàticament des d'uno script de Node o Bun.

## Instal·lació

Instal·leu l'eina global de línia d'ordres (cal instal·lar primer [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Ús

Creeu i previsualitzeu un sol component o una mostra completa del lloc:

```sh
# Genera el component, els estils, les entrades i la plantilla de previsualització a ui/Alert
webc new Alert

# Inicia el servidor de desenvolupament de la mostra completa de la biblioteca
webc dev

# Inicia el servidor de depuració d'un sol component, amb el servei de paquet Lynx i el contenidor d'escriptori
webc dev Copy --lynx --desktop
```

Construeix en dos passos un component independent sense dependències npm i el descarrega al directori de destinació:

```sh
# Primer pas: compila ui/ en un component descarregable, llegible, amb rutes relatives i sense dependències npm (dist/dl)
webc dl

# Segon pas: genera a partir de dist/dl els artefactes comprimits i importables mitjançant URL en línia per a la publicació a CDN/npm (dist/pub)
webc pub

# Descarrega Copy i els seus components dependents des del CDN npm predeterminat a src/ui (sense modificar package.json)
webc add Copy

# Descarrega només els idiomes necessaris i personalitza la font o el directori de sortida
webc add I18n --lang zh,en -o public/ui --from https://example.com/c/Copy.js
```

Tradueix i construeix tot el lloc o una aplicació per a dues plataformes:

```sh
# Verifica la sintaxi .nt i executa una traducció incremental mitjançant @i18n.site/sdk
webc tran

# Compila només els paquets d'idiomes per a les dues plataformes a dist/i18n
webc i18n --target all

# Compila els paquets d'idiomes i construeix els artefactes de producció per a Web i Lynx
webc build --target all

# Construeix una mostra independent del lloc (exportant alhora els paquets de components en línia de /c/); també es pot iniciar el servei de previsualització local
webc site --preview
```

## Paràmetres de línia d'ordres

### `new <name>`

Genera una plantilla de component purament funcional dins del directori de component especificat.

- `<name>`: paràmetre posicional obligatori, nom del component
- `--ui-dir`: directori arrel de la biblioteca de components, per defecte `ui`
- `--from`: codi de l'idioma d'origen, per defecte `zh`

### `dev [comp]`

Inicia el servidor de desenvolupament d'un sol component o de la mostra completa.

- `[comp]`: nom opcional del component; si s'omet, s'inicia el servei de mostra de tot el lloc
- `--ui-dir`: directori arrel de la biblioteca de components, per defecte `ui`
- `--from`: codi de l'idioma d'origen, per defecte `zh`
- `--port`: port de depuració de Web, per defecte `3000` (el servei Lynx utilitza `port + 1`)
- `--host`: adreça d'escolta, per defecte `127.0.0.1`
- `--lynx`: inicia alhora el servidor de desenvolupament de compilació Lynx i el canal d'actualització automàtica `/_webc_reload`, per defecte `false`
- `--desktop`: activa la depuració de Lynx i inicia l'host de depuració d'escriptori `desktop/lynxtron`, per defecte `false`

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
- `--from`: font del component; admet noms de paquets npm, directoris locals o adreces HTTP remotes, per defecte `@webc.site/ui`
- `-o, --out`: directori de destinació d'escriptura, per defecte `src/ui`
- `--lang`: especifica una llista de codis d'idiomes a descarregar (l'idioma d'origen es conserva sempre; si s'omet, es descarreguen tots els idiomes disponibles)
- `--force`: sobrescriu forçosament els fitxers modificats manualment localment que ja hi hagi, per defecte `false`

### `site`

Construeix una mostra estàtica publicable de components; per a cada idioma, genera un JSON amb el llistat de components i documentació Markdown, i munta els paquets de publicació independents a `/c/` (inclosos els de `/c/dl/`).

- `--ui-dir`: directori arrel de la biblioteca de components, per defecte `ui`
- `--site-dir`: directori del codi font del lloc de presentació, per defecte `site`
- `--from`: codi de la llengua d'origen, per defecte `zh`
- `--out`: directori de sortida, per defecte `dist/site`
- `--suffix`: sufí del nom del fitxer del paquet de llengua amb hash de contingut, per defecte `.js`
- `--s3`: puja els paquets de llengua de producció a l'emmagatzematge d'objectes mitjançant [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up), per defecte `false`
- `--tran`: executa `tran` per a la traducció incremental abans de la compilació, per defecte `false`
- `--preview`: inicia el servidor local de previsualització HTTP després de la compilació (amb retrocés per a SPA), per defecte `false`
- `--port`: port de la previsualització local, per defecte `4173`
- `--host`: adreça del servidor de la previsualització local, per defecte `127.0.0.1`

### `i18n`

Escaneja tots els termes dels components del directori i compila per generar paquets de llengua agrupats per mòdul de component en mode de desenvolupament o per hash de contingut en mode de producció.

- `--dir`: matriu de directoris a escanejar, per defecte `['ui']`
- `--from`: codi de llengua d'origen de retrocés, per defecte `zh`
- `--target`: objectiu de compilació, admet `web`, `lynx` o `all`, per defecte `web`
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

### `build`

Executa la compilació dels paquets de llengua de producció, la substitució de l'arbre sintàctic abstracte de `$i18n` i la compilació dual de Rsbuild.

- `--entry`: ruta del fitxer d'entrada; si s'omet, cerca automàticament `demo/_.js` o `_.js` sota el primer component
- `--dir`: matriu de directoris per escanejar termes, per defecte `['ui']`
- `--from`: codi de la llengua d'origen, per defecte `zh`
- `--target`: objectiu de la compilació, admet `web`, `lynx` o `all`, per defecte `web`
- `--suffix`: sufí dels paquets de llengua de producció, per defecte `.js`
- `--out`: directori arrel de sortida, per defecte `dist`
- `--s3`: puja els paquets de llengua a l'emmagatzematge d'objectes i injecta l'URL en línia a la configuració d'entrada, per defecte `false`
- `--tran`: executa `tran` automàticament abans de la compilació, per defecte `false`
- `--desktop`: compila simultàniament els productes de Lynx i copia `main.lynx.bundle` a `desktop/lynxtron`, per defecte `false`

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

Quan s'activa `--s3`, els paquets de llengua es pugen per hash de contingut mitjançant [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up), i es fa servir `--suffix` per determinar si s'escriu un objecte amb extensió o un objecte sense sufí.
