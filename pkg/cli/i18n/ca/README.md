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

Construeix en dos passos un component independent sense dependències npm i el descarrega al directori de destinació:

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

### `site`

Construeix un lloc d'exhibició estàtic de components publicable i genera HTML multilingüe, `/ls/<lang>.json`, paquets lingüístics de demostració independents per a cada component a `/i18n/demo/<Comp>/<lang>.js` i el paquet de publicació de components en línia a `/c/`.

- `--ui-dir`: directori arrel de la biblioteca de components, per defecte `ui`
- `--site-dir`: directori del codi font del lloc de presentació, per defecte `site`
- `--conf, -c`: Ruta del fitxer de configuració del lloc; per defecte, llegeix `<site-dir>/site.nt`
- `--from`: codi de la llengua d'origen, per defecte `zh`
- `--ext`: Extensió dels enllaços de ruta (per exemple, `.html` o una cadena buida)
- `--out`: directori de sortida, per defecte `dist/site`
- `--suffix`: sufí del nom del fitxer del paquet de llengua amb hash de contingut, per defecte `.js`
- `--s3`: Pujar els paquets lingüístics de producció del lloc principal a un emmagatzematge d'objectes mitjançant [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up); per defecte, `false`
- `--tran`: Abans de la construcció, executa una traducció incremental amb `tran` (si existeix `i18n.nt` al directori arrel, es fa una traducció completa segons les seves regles); per defecte, `false`
- `--preview`: Després de la construcció, inicia un servei local de vista prèvia HTTP (amb redirecció d'errors 404); per defecte, `false`
- `--port`: port de la previsualització local, per defecte `4173`
- `--host`: adreça del servidor de la previsualització local, per defecte `127.0.0.1`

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
