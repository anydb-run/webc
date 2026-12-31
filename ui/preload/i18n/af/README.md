# Vooraai van die preload-module

`preload(loader)` gee `[load, peek]` terug. Die laai begin slegs wanneer `load()` vir die eerste keer aangeroep word; gelyktydige aanroepe van dieselfde module deel een gemeenskaplike Promise. Indien dit misluk, word die module by die volgende aanroep weer gelaai. `peek()` gee die reeds gelaaide module sinchronies terug; indien die laai nog nie voltooi is nie, gee dit `undefined` terug.

`onIntent(button, load)` laai vervroeg wanneer die wyser daaroor beweeg, daarop gedruk word of sleutelbordfokus daarop is, en gee die ontkoppelingsfunksie terug. Dit word aanbeveel om slegs modules vooraai te doen, te wag tot die gebruiker klik voordat sake-data aangevra word, en `lazyView` of `lazyDialog` te gebruik om wag- en probeerweermeldings weer te gee.

## Parameters en uitvoering

- `loadCached(loader)` geef ’n laaifunksie terug. Die eerste aanroep en gelyktydige aanroepe deel dieselfde Promise; ná sukses word die geborgde waarde sinchronies teruggegee, en by ’n mislukking kan die proses probeer word. Dit is geskik vir scenario’s waarin reeds gelaaide komponente sinchronies gemonteer moet word.
- `loadOnce(loader)` gee slegs die laaifunksie terug en is geskik vir knoppies en opskakelvensters wat nie die resultaat sinchronies hoef te lees nie. Gelyktydige aanroepe deel dieselfde Promise; indien dit misluk, kan dit probeerweer word.
- `preload(loader)`: `loader()` gee 'n Promise of 'n wagbare module-invoergevolg terug. `load()` gee die gedeelde laai-Promise terug; indien die laai misluk, word die kas geleeg vir die volgende probeerslag, en `peek()` gee die reeds voltooi module terug.
- `onIntent(el, load)`: Luister na `pointerenter`-, `pointerdown`- en `focus`-gebeurtenisse op `el` en roep `load()` aan; dit gee die ontkoppelingsfunksie terug. Indien die laai tydens 'n gebeurtenis misluk, word die fout geïgnoreer; die amptelike laaistap kan steeds weer met `load()` aangeroep en foute kan hanteer word.
