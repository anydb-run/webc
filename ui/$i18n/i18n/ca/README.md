# Carrega el diccionari sota demanda i actualitza el component in situ en canviar d'idioma

Els components se subscriuen al text mitjançant `$i18n`. Diversos components comparteixen l'idioma actual i les pestanyes de la mateixa font se sincronitzen mitjançant `BroadcastChannel`. Quan necessiteu un botó de selecció d'idioma, utilitzeu-lo juntament amb [I18n](../../../I18n/i18n/zh/README.md).

## Canvieu d'idioma

Els llocs WebC i les previsualitzacions independents es inicialitzen automàticament. Quan muntin la vostra pròpia aplicació, configureu la llista d'idiomes i l'idioma d'origen abans de muntar els components. Si s'omet el tercer paràmetre, `init` detecta automàticament l'idioma inicial.

```js
const lang_li = ['zh', 'en']
const unLang = init(lang_li, 'zh')
const un = onLang((lang) => {
  document.documentElement.lang = lang
})
setLang('en')
```

- En tançar l'aplicació, crideu primer `un()` per cancel·lar la subscripció pròpia i, a continuació, `unLang()` per tancar el canal entre pestanyes, netejar la memòria cau i aturar la vinculació del diccionari. Després d'una nova inicialització, la funció de neteja antiga no tancarà la nova instància.
- `init(lang_li, source, initial?)`: estableix la llista d'idiomes disponibles i l'idioma d'origen; si s'omet `initial`, es detecta automàticament, i retorna una funció de neteja. Una crida sense paràmetres atura l'escolta, tanca el canal i buida la memòria cau.
- `LANG` i `LANG_LI` són, respectivament, l'idioma actual i la llista d'idiomes disponibles.
- `langDetect(lang_li, source, candidate?)` fa coincidir per ordre l'idioma especificat, l'emmagatzematge local i les preferències del navegador; finalment, recorre a l'idioma d'origen o al primer element de la llista.
- `onLang(fn)` crida immediatament la funció quan ja hi ha un idioma disponible. En desmuntar, crideu la funció `un()` retornada.
- `setLang(code)` actualitza l'idioma actual i notifica els subscriptors. Tornar a establir el mateix idioma no actualitza.

## Text dels components

```js
const un = $i18n((copy, failed) => {
  $txt(tip, has_error ? failed : copy)
})
```

`$i18n` necessita ser processat pel compilador WebC. Els paràmetres de la callback corresponen a les claus de `_.nt` de l'idioma d'origen del component. En desmuntar, crideu `un()`. En temps d'execució, s'ignoren les sol·licituds anteriors que es retornin abans del canvi d'idioma o després del desmuntatge. Si la sol·licitud actual falla, es conserva el text ja mostrat, l'error es mostra a la consola i es buida la memòria cau fallida. La propera vegada que es carregui aquest idioma, es pot tornar a fer la sol·licitud. Els components instal·lats directament o importats des d'un CDN ja estan compilats.

## Mètodes de càrrega

- Per a tot el lloc, utilitzeu `setPacks(prefix, hash_li)`; l'ordre de `hash_li` coincideix amb la llista d'idiomes. `setProdLoad(load)` registra un carregador personalitzat; `load(code)` retorna una Promise que es resol en un array bidimensional ordenat per número de component, on les entrades de cada component van en ordre de compilació. Tornar a registrar buida la memòria cau dels paquets d'idiomes de tot el lloc.
- `langWait(code)` precarrega el paquet d'idiomes de tot el lloc. Llegeix la memòria cau segons el resultat de la coincidència d'idiomes i llança un error si la càrrega falla. En mode de desenvolupament, importeu `devWait(comp_key, code)` des de `$i18n/dev.js` per precarregar el diccionari d'un únic component.
- `i18nReg(comp_id, apply)` se subscriu al diccionari de tot el lloc; `i18nComp(meta_url, source, lang_li, base_rel, apply)` se subscriu al diccionari d'un component independent; `i18nDemo(source, lang_li, prefix, hash_li, apply)` se subscriu al diccionari d'una demostració en línia. Els tres retornen una funció de neteja, i `apply` rep l'array o l'objecte d'entrades corresponent al component.
- `@webc.site/ui/$i18n/dev.js` també exporta `i18nDev(key, apply)`, `i18nDevDrop(key)`, `devWait(key, code)` i `devWatch(path, refresh = i18nDevDrop)`. `devWatch` retorna una funció d'aturada que tanca automàticament el flux d'esdeveniments quan la pàgina s'amaga. El codi font dels components utilitza uniformement `$i18n`; el compilador de desenvolupament selecciona automàticament el punt d'entrada de desenvolupament, mentre que les versions descarregades i les de CDN no inclouen lògica d'actualització en calent.
