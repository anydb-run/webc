# webc

Sistema de components funcionals sense framework per a Web i Lynx, amb la seva cadena d'eines de construcció.

Cada component es desa en un directori independent que conté el codi font, els estils, les entrades multilingües i el punt d'entrada de la vista prèvia; en la fase de construcció es pot generar un producte ESM natiu amb zero dependències npm, descarregable i modificable directament o importable mitjançant una URL en línia amb `import`.

Basat en [oxc-parser](https://www.npmjs.com/package/oxc-parser), reescriu les crides a `$i18n` durant la compilació com a accés a paquets d'idioma per index posicional, de manera que en canviar l'idioma el text de la interfície es refresca in situ sense recarregar la pàgina.

Durant el desenvolupament, les entrades es carreguen sota demanda per component i es dona suport a l'actualització en calent; els paquets publicats independentment carreguen l'idioma corresponent sota demanda per component; en la construcció de tot el lloc, es fusionen per idioma en fitxers amb hash de contingut, amb opció de pujar-los a l'emmagatzematge d'objectes o escriure'ls en un directori local.

## Instal·lació

Instal·lació global de l'eina de línia d'ordres (cal instal·lar prèviament [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Ús

Crear un component, iniciar la vista prèvia del lloc d'exposició, construir en dues etapes el paquet de component independent i descarregar-lo al projecte consumidor:

```sh
# Crear la plantilla d'un nou component
webc new Alert

# Iniciar la vista prèvia del lloc d'exposició de tots els components
webc dev

# Iniciar depuració aïllada d'un sol component (opcional: activar el flux de depuració de Lynx)
webc dev Copy --lynx

# Pas 1: construir un component descarregable, llegible i amb zero dependències npm a dist/dl
webc dl

# Pas 2: a partir de dist/dl, construir un paquet de doble capa amb referències d'URL en línia i publicació a npm a dist/pub
webc pub

# Descarregar el component i les seves dependències des d'un CDN o un directori local sense dependències npm a src/ui (sense modificar package.json)
webc add Copy Toast -o src/ui

# Construir els recursos de producció de tot el lloc i els paquets d'idioma amb hash de contingut
webc build --target all
```

També es pot importar el producte de la construcció del pas 2 directament al navegador o al codi front-end mitjançant una URL en línia:

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## Estructura dels paquets

- [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli): eina de línia d'ordres que integra plantilles, depuració, traducció, construcció en dues etapes, descàrrega sense dependències npm i empaquetat de tot el lloc
- [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile): compilador d'arbre sintàctic abstracte per a `$i18n`, analitzador de dependències d'importació i validador de compilació de paquets d'idioma `.nt`
- [@webc.site/i18n](https://www.npmjs.com/package/@webc.site/i18n): gestió d'estat multilingüe, bus global entre instàncies, difusió entre pestanyes i carregador d'execució per a ambdós extrems
- [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild): connector de [Rsbuild](https://rsbuild.dev/) que unifica les configuracions de construcció de Web i [Lynx](https://lynxjs.org/) i middleware del lloc d'exposició
- [@webc.site/web](https://www.npmjs.com/package/@webc.site/web): primitives d'operació de nodes nadius del navegador, injecció d'estils, enllaçament d'esdeveniments, porta-retalls i barra de desfilament virtual
- [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx): primitives de nodes alineats per a ambdós extrems basades en l'Element PAPI de Lynx i pont de doble fil entre el fil principal i el fil de fons
- [@webc.site/rx](https://www.npmjs.com/package/@webc.site/rx): contenedors de valors reactius de funcions pures molt senzilles i primitives d'assinaturament derivat

## Directori de components

Cada component es troba a `ui/<nom_del_component>/` i conté de manera autònoma tots els recursos d'execució i documentació:

- `_.js`: punt d'entrada principal del component, que exporta la funció de muntatge `(dom, ...args) => unmount`
- `_.styl`: estils de [Stylus](https://stylus-lang.com/), escrits dins l'abast de la classe arrel del component, sense `@import` entre components
- `i18n/<idioma>/_.nt`: entrades clau-valor en una sola capa, amb suport per a l'interpolació de plantilles de [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
- `i18n/<idioma>/README.md`: documentació del component; el títol de la primera línia s'utilitza com a resum de l'índex del lloc d'exposició
- `demo/`: punt d'entrada de vista prèvia independent; s'ignora automàticament en construir el paquet de descàrrega independent

## Components integrats

- [Box](https://atomgit.com/anydb/webc/tree/main/ui/Box): targeta de contenidor amb etiqueta i descripció en diverses línies
- [Copy](https://atomgit.com/anydb/webc/tree/main/ui/Copy): botó de copiar amb un sol clic, amb indicador d'estat i restabliment automàtic
- [I18n](https://atomgit.com/anydb/webc/tree/main/ui/I18n): selector d'idioma desplegable
- [Scroll](https://atomgit.com/anydb/webc/tree/main/ui/Scroll): contenidor de barra de desfilament flotant personalitzada multiplataforma
- [Tab](https://atomgit.com/anydb/webc/tree/main/ui/Tab): panell d'ongletes de canvi d'estat
- [Toast](https://atomgit.com/anydb/webc/tree/main/ui/Toast): avís lleuger a la part superior, amb tancament automàtic, substitució per cua i sortida en premre Esc

## Configuració de traducció

En executar `webc tran` o passar `--tran` a la comanda de construcció, les entrades `.nt` i la documentació es tradueixen mitjançant [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Exemple de `i18n.nt` al directori arrel del repositori:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: comodí del directori a escanejar per a la traducció
- `from`: codi de l'idioma d'origen
- `to`: llista de codis d'idiomes objectiu; en ometre's, es tradueix a tots els idiomes objectiu integrats a l'eina

Per a la documentació de les interfícies de cada subpaquet i la llista completa de paràmetres de la línia d'ordres, consulteu la documentació de [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli).
