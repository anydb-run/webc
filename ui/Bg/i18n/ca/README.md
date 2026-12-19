# Fons de tela de seda suau i lluminosa sense costures

Proporsiona un fons de seda suau i lluminosa de color blanc grisenc uniforme per a tot el lloc, juntament amb un restabliment bàsic de la maquetació; es pot reutilitzar en contenidors de tela independents mitjançant `.Bg`.

## Punts claus de la integració

Només cal importar `import './ui/Bg/_.js'` una vegada al punt d'entrada de l'aplicació per aplicar el fons de pàgina completa i les regles de tipografia. Per a contenidors locals, utilitza la classe `Bg`. No hi ha cap callback de muntatge ni cap gestor de desmuntatge.

## Exemple d'ús

```js
const canvas = $div('Bg')
```

## Descripció dels estils

- A `@layer base`, configureu de manera unificada per a `html, :host` la font global sense serifa variable `t`, el desplaçament suau i l'ajust fi de la font, evitant que se sobreescrigui la prioritat local dels components
- Establiu automàticament per a `html, body` el fons fix de la finestra de visualització `svg/bg.svg` i el color de tinta principal `var(--c-ink, #111)`
- Configureu de manera unificada per a `code, kbd, samp, pre` i la classe d'eines `.Mono` (incloent-hi `.Mono > input` / `.Mono > textarea`) la font monoespaciada `c`, i activeu `font-family: inherit` per als controls de formulari
- La classe d'estil `.Bg` es pot utilitzar directament per omplir el fons de blocs locals
