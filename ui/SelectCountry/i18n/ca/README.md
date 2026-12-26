# Quadre de selecció de països o regions amb cerca

Desplegueu la llista per seleccionar directament, o introduïu el nom en l'idioma actual, el nom en anglès, el codi de regió de dos caràcters o el prefix telefònic per filtrar. Utilitzeu les tecles de direcció i Retorn per confirmar, i Esc per cancel·lar. El camp de text mostra el nom localitzat, mentre que el callback retorna el codi de regió estable de dos caràcters.

```js
const country = SelectCountry(form)
```

```js
const country = SelectCountry(form, onChange, 'CA')
country.setVal('JP')
```

- `SelectCountry(dom, onChange?, value?)` dedueix per defecte la regió inicial segons l'idioma de la interfície actual. En canviar d'idioma, es conserven les opcions i el text de cerca que s'està introduint.
- `input` és un camp de text natiu. `getVal()` retorna el codi de regió confirmat. `isEditing()` indica si s'està duent a terme una cerca.
- `setVal(code, notify = false)` actualitza la selecció, sense activar el callback per defecte. `unmount()` neteja els nodes, els escoltadors i la subscripció a canvis d'idioma.
- El selector reutilitza la interacció amb el teclat i la barra de desplaçament virtual de [SelectSearch](https://webc.site/zh/ui/SelectSearch). Comparteix les dades de [country](https://webc.site/zh/ui/country) amb [InputPhone](https://webc.site/zh/ui/InputPhone). Cada regió només es mostra una vegada; les regions que comparteixen prefix telefònic es poden seleccionar per separat.
