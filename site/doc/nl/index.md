# WebC

Minimalistische functionele webcomponenten, meertalige compilatie zonder runtime-overhead en een engine voor statische HTML + dynamische siteclusters.

## Kernontwerp

- Geen runtime-koppeling met frameworks: componenten exporteren enkel pure functies `(dom, ...args) => unmount` die via fijnmazige `$`-primitieven rechtstreeks de native DOM aansturen
- Compile-time `$i18n`-macro: tijdens de build worden meertalige teksten gecompileerd naar numerieke slots en op aanvraag opgesplitste taalpakketten met minimale closure-overhead
- Distributieketen zonder afhankelijkheden: `webc dl` en `webc pub` genereren componentbroncode die geen npm-installatie vereist en direct via een ESM-url in de browser kan worden geïmporteerd of lokaal kan worden gekopieerd
- Statisch voorrang, dynamische eilanden (SSG + Islands): de kerndocumentatie, navigatie, componentenindex en MathML-vormules worden tijdens de build direct als volledige, semantisch correcte HTML gegenereerd; zoeken, taalwisselen, code kopiëren en component-sandboxen worden progressief verbeterd door lichte eilanden

> [!TIP]
> Voer in de terminal `bun dev` uit om deze site live te bekijken op `http://127.0.0.1:3000`. Hot-reloading voor `.md`, `.pug` en `.nt` wordt ondersteund.

## Snel aan de slag

```sh
bun dev
bun site --ext .html --preview
```
