# Guía para escribir e depurar demostracións

Cada compoñente dispón dunha vista previa autocontida e independente en `ui/<Comp>/demo/`, sen necesidade de backend nin encadeamento previo, e adaptada a varios idiomas, o que facilita a depuración independente e a validación automatizada mediante navegador.

## 1. Normas para escribir demostracións (`ui/<Comp>/demo/`)

- O ficheiro de entrada `demo/_.js` debe exportar unha función pura `(dom) => unmount` que, ao desmontar, limpe o compoñente, as subscricións a `i18n` e os nós DOM mediante `$un([...], () => $rm(dom, wrap))`.
- A redacción da demostración escríbese en `demo/i18n/zh/_.nt` e actualízase no sitio mediante `$i18n` (quedan prohibidas as cadeas de texto nunha lingua concreta codificadas de forma fixa, así como reutilizar o ficheiro `_.nt` do propio compoñente cando non exista `demo/i18n/`).
- Para a disposición dos contedores xerais, reutilícese prioritariamente [ui/_demo](../../ui/_demo/_.js) (como `DemoRow`, `DemoCol`, `DemoMsg`). Os estilos específicos da demostración do compoñente escríbense en `demo/_.styl`; queda prohibido trasladar ao `_.styl` do propio compoñente os espaçados, fondos ou bordes destinados unicamente á presentación.
- Queda prohibido escribir `@import '../_.styl'` en `demo/_.styl` ou realizar `@import` entre compoñentes; o compoñente a demostrar e os seus dependentes deben importarse mediante `import` de JS.
- Utilícese datos simulados para mostrar o estado principal e as interaccións típicas, evitando elementos repetitivos ou redundantes:
  - Nin repita na demostración o nome do compoñente, introducións longas nin botóns para cambiar entre «chinés / English».
  - A barra superior do sitio xa integra [I18n](../../ui/I18n/); ao depurar un único compoñente con `bun dev <Comp>`, [dev.js](../../pkg/cli/src/cmd/dev.js) engade automaticamente no canto superior dereito un selector global de idioma.
  - Os compoñentes de ventás modais (como [Box](../../ui/Box/)) deben activarse ao premer nun botón; non deben abrirse automaticamente ao montarse nin ocultar toda a páxina.

## 2. Comandos de depuración local

- Inicie a vista previa do sitio completo da biblioteca (ao engadir ou modificar compoñentes ou entradas en `ui/`, reconstrúese automaticamente o índice e actualízanse os cambios en quente):

```sh
bun dev
```

- Inicie a vista previa illada dun único compoñente (compatible con HMR e actualizacións en quente das entradas):

```sh
bun dev Copy
```

- Todos os navegadores deben acceder a `http://127.0.0.1:3000` (use `127.0.0.1` en lugar de `localhost`).

## 3. Lista de comprobación para a validación no navegador

- Comprobe que a consola e as solicitudes de rede non presenten erros 4xx/5xx nin anomalías de script.
- Nin no escritorio (`1280x800`) nin no móbil (`390x844`) debe haber barras de desprazamento horizontal nin desbordamentos.
- Ao cambiar entre distintos idiomas (como chinés, inglés, xaponés ou árabe RTL), o título da demostración, os botóns e os textos de estado deben actualizarse no sitio e de maneira sincronizada.
- As pestañas, as seleccións despregables, a apertura de ventás, o peche mediante Esc ou máscara, a retroalimentación ao copiar, o filtrado por busca e a navegación co teclado deben funcionar correctamente.
- As listas de tarxetas, os campos de entrada, os bloques de código e os botóns con iconas deben estar aliñados, sen texto esmagado nin quebras de liña non desexadas.
