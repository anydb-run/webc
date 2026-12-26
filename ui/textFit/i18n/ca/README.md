# Adaptació de la mida de text

Utilitza un llenç fora de pantalla per mesurar i el trencament de línies per programació dinàmica per calcular automàticament la mida de text més equilibrada i ajustada a l'amplada del contenedor, sense cap refluix del DOM.

## Punts clau d'integració

S'exporta per defecte `textFit(el, min_size = 16, max_size = 26, prop = '', max_lines = 4)`. Retorna `[sync, stop]`. En passar `prop`, s'escriu a la variable CSS indicada (per exemple, `'--hero-size'`); si s'omet, s'escriu directament a `fontSize`.

El component calcula immediatament en muntar-se i reutilitza `watchLayout` de `dom/resize.js` per observar simultàniament `ResizeObserver`, `document.fonts.ready` i `loadingdone`; en canviar el text o l'idioma, es crida `sync()` per actualitzar. Si el contingut és buit o l'amplada del contenidor és `0`, s'omet l'actualització. Cridar `stop()` desconnecta les observacions i suprimeix els estils en línia o les variables escrites.

L'entrada purament algorítmica `ui/textFit/fit.js` no depèn del DOM i es pot importar aïlladament per reutilitzar-la en proves o en la fase de compilació.

## Exemple d'ús

```js
const [sync, stop] = textFit(brief_el, 16, 26, '--hero-size')
// Es dispara manualment després d'un canvi de text
sync()
// Es neteja en desmuntar
stop()
```

## Paràmetres i valor de retorn

- `el`: element de text que cal adaptar en mida
- `min_size = 16`: mida de text mínima (px)
- `max_size = 26`: mida de text màxima (px)
- `prop = ''`: nom de la variable CSS objectiu; si és buit, s'escriu a `el.style.fontSize`
- `max_lines = 4`: nombre màxim de línies permès
- Retorna `[sync, stop]`: funció de recàlcul manual i funció de neteja idempotent
