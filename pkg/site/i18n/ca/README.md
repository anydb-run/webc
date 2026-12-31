# Interfície de construcció del lloc

Converteix documents Markdown i demostracions de components en un lloc web estàtic multilingüe o en una aplicació fora de línia. El lloc en línia ofereix pàgines prerenderitzades, components interactius carregats sota demanda, un índex de documents accessible per a models i un mapa del lloc comprimit.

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
- `setUiDir(dir)` especifica el directori dels components; per defecte és `ui`.
- `setFromLang(lang)` especifica l'idioma d'origen; si s'omet, s'utilitza `from` o `zh` de la configuració.
- `setMode(mode)` selecciona `page`, `app` o `s3`; el valor predeterminat és `page`.
- `setOut(dir)` estableix el directori arrel de sortida de `page` i `app`. Durant la construcció s'escriu en un directori temporal del mateix nivell, i només s'hi substitueix `<out>/<mode>` quan s'han completat les pàgines, els recursos i els paquets de components. Els directoris de recursos independents es canvien alhora, i si el canvi falla, es revés. El mode S3 no crea ni neteja el directori de sortida
- `setCacheDir(dir)` especifica el directori arrel de la memòria cau. El valor predeterminat és `.cache/webc-site`.
- `setImportmap(enable = true)` controla si s'utilitza el mapa d'importacions de la configuració. Està activat per defecte.
- `setExtensionless(enable)` controla si s'omet el sufix dels recursos estàtics. Si s'omet, s'utilitza el valor de la configuració. En `s3`, s'omet per defecte.
- `setTran(enable)` Controla si s'ha d'invocar el callback de traducció abans de la construcció. El mode S3 omet la traducció per defecte; els altres modes llegeixen `tran` de la configuració.
- `setWriteHistory(enable = true)` Controla si s'ha d'escriure l'historial de pàgines. El mode S3 sempre llegeix l'historial només en mode de lectura.

### Recursos estàtics

- `setCdnOut(dir)` Estableix el directori de sortida de recursos per a la construcció local.
- `setCdnPrefix(prefix)` estableix el prefix de l'adreça dels recursos i completa la barra final si cal.
- `setSuffix(suffix)` especifica un sufix unificat. `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` i `setBinSuffix` sobreescriuen individualment el tipus de recurs corresponent.
- `setEmit(emit)` Personalitza l'escriptura de recursos estàtics. El callback rep `(buf, kind, ext, hash)` i retorna la clau del recurs. Les claus de Markdown han de conservar el sufix `.md`.
- `setS3Hooks(false)` fa que el publicador extern assumeixi el control de dos grups d'objectes i que se saltin les crides de retorn de publicació definides a la configuració.
- `setConcurrency(n = 16)` limita el nombre de concurrencies de les crides de retorn per escriure recursos personalitzats. Les escriptures integrades a memòria i a disc s'executen directament.

### Vista prèvia i callbacks

- `setPreview(enable)` inicia un servei local de vista prèvia després de la construcció.
- `setHost(host)` i `setPort(port)` especificen l'adreça i el port d'escolta de la vista prèvia. Si s'ometen, s'utilitzen `preview.host` i `preview.port` de la configuració.
- `setTranslate(translate)` registra la funció de traducció. Quan la traducció està activada, s'invoca `translate(conf)` abans de la construcció.
- `setPublish(publish)` registra la funció de publicació de components. Només quan `page` té activada la vista de components i hi ha components oficials, s'hi crida `publish(conf, comp_li, version, dict_map)`. Cal escriure-hi el `conf.out_dir` d'aquesta tasca. `dict_map` proporciona el diccionari resolt segons el directori de cada component

## Publicació externa

Importa `release` des de `@webc.site/site`. Utilitza `const [url, compile] = release(cwd)` per llegir l’adreça del lloc i, després de fer coincidir el domini dels recursos, crida `await compile(cdn_prefix, progress)`. El paràmetre opcional `progress` rep el nom i la quantitat de fases.

Les dues etapes comparteixen la mateixa lectura de `site.nt`. El constructor retorna `[assets, pages, lang_li]`, i la part cridant n’assumeix la càrrega, ometent el retorn de publicació del lloc.

## Resultats de la construcció

Les rutes, la demostració i el diccionari comparteixen l’àmbit de publicació. El lloc de presentació escaneja els components oficials i l’entrada del lloc; el lloc de negoci només recull components seguint les referències del lloc. Les referències, directes o indirectes, a esborranys generen un informe de la cadena de dependències. La representació del costat del servidor i la distribució de components reutilitzen el mateix conjunt de diccionaris. La compilació de producció proporciona directament al paquetador el codi font d’entrada i llegeix els scripts i els estils a partir del graf de dependències d’aquesta entrada. Només el servei de desenvolupament i `webc gen` escriuen a `site/.gen`.

`page` i `s3` comparteixen el procés de generació d’icones, fitxers estàtics i scripts per als fils de servei. Els fitxers estàtics es comproven juntament amb els estils de la configuració; els enllaços simbòlics que apunten a recursos d’esborrany interrompen la compilació. La compilació al disc copia directament els fitxers estàtics ordinaris, i les icones generades només s’escriuen al directori de sortida. El paquet de components de `page` consumeix directament la llista de descàrregues i els fitxers emmagatzemats en memòria. Els llocs de negoci ordinaris no generen cap directori de components ni entrada de demostració. `app` serialitza les dades de les pàgines per idioma i, un cop finalitzat el paquetatge, escriu aquestes dades com a paràmetres en el script fora de línia, evitant que el paquetador analitzi totes les dades de les pàgines del lloc.

`await job.build()` retorna el resum d'aquesta construcció:

- `mode`: mode de construcció actual.
- `page` i `app` retornen `out_dir` i `cdn_out_dir`.
- El mode S3 retorna `s3: [assets, pages]`. Aquests dos valors corresponen respectivament a un domini de recursos independent i al lloc principal, i s’emmagatzemen per clau d’objecte com `[Buffer, tipus MIME, resum complet?]`. L’escriptor de recursos integrat proporciona el resum complet perquè el publicador el reutilitzi; el publicador calcula els resums de les pàgines i dels resultats d’escriptura personalitzats. La clau de la pàgina d’inici és `index.html`; les claus de les pàgines d’inici per idioma i de la documentació tenen un format com `zh` o `zh/doc/dev`, i el tipus és `text/html; charset=utf-8`.
- `comp_li`: llista de noms dels components que participen en la construcció.
- `lang_li`: Llista de llenguatges d'aquest lloc, ordenada segons l'ordre del menú de llenguatge.
- `route_li`: llista de rutes de sortida de les pàgines, sense el prefix d'idioma.
- `lang_hash_li`: llista de hashes de recursos `[i18n_hash, data_hash]` per a cada idioma.
- `cdn_prefix` és el prefix d'adreça de recursos compartit pels scripts, les dades, els diccionaris i les tipografies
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

lang:
  default: en
  order:
    - en
    - zh
out: dist/site
tran: false
li:
  github: https://github.com/anydb-run/webc
  atomgit: https://atomgit.com/anydb/webc

doc_comp:
  - Code
  - H1
  - Md
  - O

preview:
  host: 127.0.0.1
  port: 4173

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
  bg: #ffffff
  pad: 12
  name: WebC
  short_name: WebC
  theme: #db191f
```

- `url` és l'adreça arrel del lloc; `name` i `author` s'usen per a la metainformació de les pàgines.
- `from` especifica l'idioma d'origen. El constructor detecta les pàgines al directori d'aquest idioma, llegeix l'estat de publicació i registra l'hora de modificació del text original.
- `lang.default` especifica el llenguatge que s'utilitza quan el visitant no té cap llenguatge coincident, el valor per defecte és `en`, i ha d'estar a la llista de llenguatges del lloc. En accedir a una pàgina sense prefix de llenguatge, primer es verifica la selecció desada, després el llenguatge del navegador i, finalment, s'aplica `lang.default`.
- `lang.order` especifica els llenguatges fixats al capdamunt segons l'ordre de la llista. A l'exemple anterior, l'anglès i el xinès simplificat queden fixats al capdamunt. Un mateix llenguatge només es pot especificar un cop i els llenguatges no habilitats s'ometen.
- Els altres llenguatges es disposen segons l'ordre intern i els personalitzats es col·loquen al final segons el codi. Ometent `lang.order`, tots els llenguatges segueixen l'ordre intern. El constructor genera directament un `LANG_LI` ordenat i la classificació no modifica `lang.default`.
- `out` especifica el directori arrel de sortida.
- `li` Configura els enllaços externs de la barra superior per ordre d’escriptura. El nom de la clau comença amb una lletra minúscula i pot incloure lletres minúscules, xifres, guionets i subratllats; correspon al nom de la classe d’icona de [LinkMenu](https://webc.site/zh/ui/LinkMenu). El valor ha de ser una adreça HTTP o HTTPS completa. Si es deixa buit, l’entrada queda ocultada; si només hi ha un element, l’enllaç s’obre directament.
- Les plantilles, els diccionaris, els punts d'entrada i l'historial es troben, respectivament, a `pug/`, `i18n/`, `entry/` i `history.csv` dins del directori del lloc.
- `doc_comp` especifica els components utilitzats en els documents Markdown; per defecte, `Code`, `H1`, `Md` i `O`.
- `css` és una llista de fulls d'estil globals; el mode `app` els ignora.
- `math.font` és el full d'estil de tipografies que es carrega a les pàgines amb fórmules; `md` controla l'adreça base dels enllaços del document, l'índex i les imatges, així com el comportament dels enllaços externs en finestres noves.
- `favicon` controla el fitxer font de la icona del lloc, el color de fons, el marge, el nom i el color temàtic; el mode `app` no genera cap icona.
- `preview.host` i `preview.port` són els valors per defecte del servei de vista prèvia.
- Per defecte, s'utilitzen els fitxers interns `pug/404.pug` i `view/http404.js` per a renderitzar la pàgina 404. Es poden sobreescriure localment amb `site/pug/404.pug` o `site/view/http404.js`, o bé desactivar-ho establint `not_found: false` a `site.nt`.

### Configuració de destinació i publicació

Les seccions `page`, `app` i `s3` sobreescriuen respectivament la configuració del mode corresponent; el `publish.js` del directori del lloc exporta per defecte l'objecte `{ page, app, s3 }`, que es fusiona amb la configuració de destinació corresponent.

- `prefix` estableix el prefix de les adreces dels recursos estàtics; `page` utilitza `/a/` per defecte, i `s3` s'ha de configurar amb una adreça d'un
- `cdn_out` estableix el directori de recursos locals; només s'usa per a la sortida local. `suffix` estableix el sufix dels recursos. El Markdown sempre conserva `.md`.
- `extensionless` controla si s'omet el sufix dels recursos.
- `importmap` estableix el mapa de dependències externes. Els noms i les adreces han d'acabar amb `/` o bé cap ha d'acabar-hi. El mode `app` ha d'empaquetar totes les dependències prèviament i no pot conservar el mapa d'importació.
- A `publish.js`, configureu `s3.publish(assets, pages)`. El constructor recull a memòria el llistat complet i espera que es completin les crides de retorn de publicació. En ambdós grups d'objectes, la clau és el camí i el valor és `[Buffer, tipus MIME]`. Si no s'ha configurat cap crida de retorn, només es fa la construcció.
- S3 genera i comprimeix l'HTML per idioma. Els enllaços multilingües s'escriuen al mapa del lloc.
- El gràfic de la primera pantalla es manté a [wait.svg](../../src/svg/wait.svg). Durant la construcció només s'incorpora en línia una còpia de l'SVG; `.W:before` i `.W:after` comparteixen la mateixa adreça `data:`, sense necessitat de cap sol·licitud addicional d'imatge. Els dos anells giren a velocitats diferents, donant una sensació de flux al marge interior. Modificar el gràfic canviarà tot l'HTML que el fa servir.
- L'entrada fixa `/B.js` primer registra el mapeig d'importacions i després carrega de manera concurrent les fulles d'estil i els scripts dels mòduls. Un cop finalitzades totes les sol·licituds, elimina la classe `W` de `body`. Quan el sistema està configurat per reduir els efectes dinàmics, el gràfic roman immòbil, i quan els scripts estan desactivats, es mostra directament el text estàtic.
- En el moment de publicar, configureu `Content-Type` segons el tipus d'objecte. Primer, carregueu els recursos de hash. En la primera connexió, escriviu primer `B.js` i, després, la pàgina normal i la pàgina d'inici. En publicacions posteriors, canvieu `B.js` després de la pàgina d'inici. Configureu `Cache-Control: no-store` per a `/B.js` i feu que el CDN i els fils de treball del servidor ometin la memòria cau.
- `webc site s3 --preview` ofereix directament des de la memòria les pàgines i els recursos estàtics, saltant les crides de retorn de publicació. Excepte per a la ruta arrel, les adreces que acaben amb una barra es redirigeixen amb un 301 a la mateixa adreça sense barra final, conservant els paràmetres de consulta.

### Navegació i encaminament

La navegació interna determina la barra lateral segons la ruta; el cos i la barra lateral es llegeixen en paral·lel. Per a la mateixa adreça, la barra lateral i la cerca comparteixen les sol·licituds en tràmit, i la sol·licitud no s'interromp fins que el darrer lector la finalitza. Les aplicacions fora de línia llegeixen directament les dades incrustades.

`nav` i `route` utilitzen tots dos la ruta de sortida `out` com a clau; les entrades de `nav` apareixen a la barra superior en l'ordre d'escriptura, i el ressaltat de la coincidència pren el prefix estàtic de `out` (com ara `doc/{path}` coincideix amb `doc` i `doc/*`). Les entrades de `nav` que continguin llocs reservats han d'indicar `href` explícitament (per exemple, `href: doc`).

Els camps admesos per a cada entrada són els següents:

- `i18n`: s'usa només a `nav`, clau de traducció corresponent, per defecte pren `out`.
- `href`: s'usa només a `nav`, ruta de sortida objectiu del vincle de navegació, per defecte pren `out`.
- `src`: plantilla de fitxer d'origen, admet `{lang}`, `{name}` i `{path}`. En ometre's, es considera una pàgina virtual només amb sortida.
- `view`: nom de la vista de renderització, per defecte `doc`.
- `ignore`: llista de noms de fitxer o camins relatius a ignorar.
- `rss`: si s'estableix a `true`, s'afegeix l'RSS per defecte; també s'hi pot indicar el nom del canal.
- `back`: objectiu de retrocés, inclou `out`, clau de traducció `i18n` i `mode` (`all` o `mob`).
- `href_base`, `dir_base`, `img_base`: sobreescriu l'adreça base dels enllaços, dels directoris i de les imatges dels documents.
- `ext_blank`: sobreescriu si els enllaços externs s'obren en una finestra nova.

Les rutes de documentació utilitzen de forma unificada `doc/{path}` i `href: doc`:

- `README.md` s'incorpora a la ruta del directori (el `README.md` d'arrel es produeix com a `doc`, i el `<dir>/README.md` de subdirectori es produeix com a `doc/<dir>`).
- Sempre que el lloc defineixi una ruta `doc/*` que contingui `{lang}`, cal declarar una ordenació de la barra lateral no buida a `<doc_root>/index.nt` (admet llistes planes o mapes encaixats, i les entrades poden ometre el sufix `.md`). Si falta o és buida, la construcció es deté directament.
- Quan `index.nt` omet `README`, la pàgina d'inici de documentació `doc` continua fixada al primer lloc; les pàgines no llistades s'afegeixen al final en ordre alfabètic per ruta.
- Si un `name.md` dins d'un subdirectori, en eliminar-ne el frontmatter, només conté un títol de primer nivell (`# 标题`), s'usa com a etiqueta de grup d'aquest directori i no es genera una pàgina independent; si falta la traducció, es recorre al títol de la llengua d'origen. Un `name.md` que contingui contingut es tracta encara com a pàgina habitual.

Les pàgines s'ordenen de manera estable per la ruta de sortida; per a una mateixa sortida només es conserva la primera font coincident.

- En publicar, el `publish: false` a l'encapçalament del text original exclou les rutes, els components, els diccionaris i els índexs multilingües corresponents. Si un component públic o la seva demostració fa referència directa o indirecta a un esborrany, la construcció enumera la cadena de dependències i s'atura
- Quan la traducció d'una pàgina ja publicada falta, és buida o està marcada individualment com a esborrany, la construcció recopila els errors i conserva el directori de publicació original. La manca de paraules en el diccionari també impedeix la publicació
- Mode de desenvolupament (`webc dev`): les pàgines i els components marcats com a `publish: false` encara mostren el resum, el cos i la demostració, i mostren l'etiqueta «No publicat» a la targeta i al títol, però no entren a `llms.txt`, `sitemap.xml` ni RSS. Les traduccions que falten no impedeixen navegar per les llengües existents; en accedir a una ruta d'idioma de documentació o blog no traduïda es retorna 404.

## Índex multilingüe

A `site.nt`, configureu `url` amb l'adreça completa del lloc oficial, per exemple `https://webc.site`. Tant `page` com `s3` publiquen l'índex d'idiomes i el mapa del lloc al lloc principal. El servidor de desenvolupament utilitza la ruta de `page`. Les aplicacions fora de línia només generen `index.html` i `app.js`.

- `/llms.txt` enumera els punts d'entrada de l'índex per idioma; l'idioma d'accés per defecte apareix en primer lloc.
- `/zh/llms.txt` agrupa els continguts per documents, blocs i components, i enumera els títols, les introduccions i les adreces Markdown. En altres idiomes, `zh` es substitueix pel codi d'idioma corresponent.
- `/sitemap.xml` és l'índex general que s'envia als motors de cerca. Per a cada idioma, es comença amb fitxers com `/zh/sitemap.xml.gz` i, quan se superen els 50.000 enllaços o els 50 MiB després de descomprimir-los, es continuen generant fragments com `sitemap-2.xml.gz`. En el desplegament, els fitxers gzip s'ofereixen tal com són per evitar tornar-los a comprimir.
- Cada registre del mapa del lloc només inclou l'adreça web canònica, llista les traduccions disponibles i l'atribut `x-default` que apunta a `lang.default`. Quan el text original té un historial, s'escriu `lastmod`. Les traduccions no tenen cap registre de modificació propi, per la qual cosa s'ometeix aquest camp.

### Cos del Markdown

Només les pàgines que tenen un fitxer d'origen exporten el cos. Durant la construcció, es suprimixen les metadades de l'encapçalament, i els fitxers del repositori i les imatges reutilitzen l'adreça base de `md`.

- `page` proporciona directament fitxers com `/zh/index.md` i `/zh/doc/dev.md`. Els cossos es poden enllaçar entre si mitjançant aquestes rutes.
- El mode S3 emmagatzema el cos dins del conjunt de recursos, amb el nom de clau `<hash>.md` i el tipus `text/markdown; charset=utf-8`. El constructor primer determina la adreça del cos i després genera les pàgines i el índex que en fan referència.
- En el mode `s3`, els enllaços entre documents del cos apunten a les pàgines web de l'idioma corresponent, per evitar que els noms de fitxer de dos documents depenguin l'un de l'altre. La pàgina web proporciona l'adreça del Markdown de la versió actual.

La pantalla inicial i les navegacions posteriors comparteixen les tasques de càrrega de mòduls segons el número de vista. En canviar d'article, es reutilitza el codi de la vista ja carregada, i el contingut de la pàgina i l'estat de muntament segueixen sent gestionats per la pàgina actual. Després d'un fracàs de càrrega, la següent navegació sol·licitarà de nou el mòdul.

Les pàgines web apunten a l'índex d'idiomes mitjançant `rel="describedby"` i al cos del document mitjançant `rel="alternate" type="text/markdown"`. En canviar de pàgina o d'idioma, l'adreça canònica, els enllaços entre idiomes, el resum per compartir i les dades estructurades s'actualitzen de manera sincronitzada. La pàgina 404 es marca com a `noindex`.

Per al format, consulteu la [proposta de llms.txt](https://llmstxt.org/), el [protocol de mapes del lloc](https://www.sitemaps.org/protocol.html) i les [directrius de Google per a pàgines multilingües](https://developers.google.com/search/docs/specialty/international/localized-versions).

## Fitxers públics

El directori `public/` de l'arrel del projecte correspon a la ruta arrel del lloc web. Durant el desenvolupament, Rsbuild proporciona els fitxers; `page` els copia al directori de sortida, i el mode S3 els llegeix i els inclou al conjunt d'objectes del lloc principal. Les aplicacions fora de línia no inclouen aquests fitxers.

- La icona del lloc llegeix `logo.svg` del directori del lloc. La construcció local copia el fitxer d'origen com a `public/favicon.svg`. El mode S3 genera en memòria un objecte amb el mateix nom. Tots dos modes generen també `favicon.ico`, una versió PNG i el manifest de l'aplicació. El navegador llegeix la icona de la pestanya des de `/favicon.ico`.
- Quan el servidor de desenvolupament escaneja les rutes, només llegeix el text original; la traducció de la llengua corresponent es llegeix només en accedir a una pàgina, un directori o un índex. Tant les traduccions com els resultats de traduccions mancants s'emmagatzemen en memòria cau fins al següent escaneig. Abans de publicar, es revisen les traduccions de totes les pàgines.
- El servidor de desenvolupament fusiona en un únic escaneig les guardes realitzades en un interval breu als directoris del lloc, dels components i de les extensions. Els escaneigs s'executen en seqüència i, en finalitzar correctament, es canvia la ruta. Si la configuració és errònia, es conserva la pàgina actual; després de corregir-la i guardar de nou, es pot tornar a intentar.
- El servidor de desenvolupament vigila els fitxers d'origen de les icones. En desar-los, es regeneren automàticament les icones i es notifica la pàgina perquè es refresqui. Si l'SVG no es pot analitzar temporalment, es conserva la versió anterior de la icona i, un cop corregit, es continua actualitzant.
- El manifest de l'aplicació ofereix icones transparents i icones retallables de 192 i 512 píxels, respectivament. Les icones retallables i les icones tàctils d'Apple fan servir `favicon.bg` com a color de fons. `favicon.pad` indica el marge d'un sol costat sobre un llenç de 64 unitats, per defecte 12. Les icones retallables han de deixar com a mínim 14, per garantir que les quatre cantonades del dibuix quadrat també quedin dins de la [zona segura circular](https://www.w3.org/TR/appmanifest/#icon-masks).
- Es commet el fitxer d'origen de la icona, la configuració del lloc i els fitxers públics mantinguts manualment. Les icones i el manifest de l'aplicació generats automàticament dins de `public/` no cal commetre'ls; els noms de fitxer es troben al `.gitignore` de l'arrel del projecte.
- En la primera engegada es crea el `robots.txt` que falti; després es conserven les modificacions manuals. Si el domini canvia, actualitzeu també l'adreça del mapa del lloc que hi apareix.
- Els fitxers de verificació de domini es poden col·locar a `public/`. El mapa del lloc i l'RSS es generen a partir de les rutes i no cal mantenir-los manualment.

## Exportacions auxiliars

En importar per ruta també s'exposen les interfícies auxiliars de construcció següents:

- `confLoad(options)` a `@webc.site/site/conf.js`: els paràmetres inclouen `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless` i `importmap`; retorna la configuració del lloc normalitzada.
- `@webc.site/site/dev.js` exporta per defecte la funció d'inici del servidor de desenvolupament, que rep com a paràmetres `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `cache_dir`, `port` i `host`.
- `routeScan(conf)` de `@webc.site/site/route.js`: retorna `{ use_ui, dict_dir_li, lang_li, comp_li, page_li, doc_groups, doc_order }`. Les pàgines amb fitxers d'origen llegeixen el cos mitjançant `page.source.text(lang)`. Els llocs on abans es cridava `text.get(lang)` ara criden aquesta funció; per comprovar si existeix traducció, es compara amb `undefined`.
- L'[eina de línia d'ordres](https://www.npmjs.com/package/@webc.site/cli) ja té configurades les devolucions de trucada de traducció i de publicació de components.
