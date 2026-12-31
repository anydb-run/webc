# Guía de redacción e depuración de demos

Cada compoñente dispón dunha vista previa autónoma e independente en `ui/<Comp>/demo/`, sen precondicións de backend nin dependencias externas, con adaptación multilingüe, para facilitar a depuración independente e a aceptación automatizada polo navegador.

## 1. Normas de redacción de demos (`ui/<Comp>/demo/`)

- O ficheiro de entrada `demo/_.js` exporta a función pura `(dom) => unmount`; ao desmontar, úsase `$unRoot(wrap, [...])` para limpar os compoñentes, as subscricións de `i18n` e os nodos DOM.
- O texto das demos redíctase en `demo/i18n/zh/_.nt` e actúase no propio lugar mediante `$i18n` (está prohibido codificar cadeas de lingua natural de forma estática, nin tampouco se permite reaproveitar o `_.nt` do propio compoñente cando non exista `demo/i18n/`).
- Para a maquetación de contedores xerais, reutilícese prioritariamente [ui/_demo](../../../ui/_demo/_.js) (p. ex., `DemoRow`, `DemoCol`, `DemoMsg`); os estilos específicos da demo dun compoñente redíctanse en `demo/_.styl`. Está prohibido introducir nos `_.styl` do propio compoñente espazamentos, fondos ou marcos destinados exclusivamente á mostra.
- Está prohibido escribir `@import '../_.styl'` ou `@import` entre compoñentes en `demo/_.styl`; os compoñentes a demostrar e os compoñentes dependentes introdúcense mediante `import` de JS.
- Empregue datos simulados para mostrar os estados centrais e as interaccións típicas, evitando elementos repetidos ou redundantes:
  - Non se repite o nome do compoñente, un texto de presentación longo nin un botón de cambio de idioma tipo «Chinés / English» na demo
  - A barra superior do sitio de presentación xa ten [I18n](../../../ui/I18n/) integrado; ao depurar un compoñente aislado con `bun dev <Comp>`, [dev.js](../../../pkg/cli/src/cmd/dev.js) monta automaticamente un selector global de idioma no canto superior dereito
  - Os compoñentes de diálogo modal (p. ex., [Box](../../../ui/Box/)) actívanse mediante o clic nun botón; non deben abrirse automaticamente ao montar, ocultando a páxina enteira

## 2. Comandos de depuración local

- Iniciar a vista previa do sitio de presentación de toda a biblioteca (ao engadir ou modificar compoñentes en `ui/` ou entradas de tradución, reconstroe o índice e actualiza en caliente automaticamente):

```sh
bun dev
```

- Iniciar a vista previa illada dun compoñente (con soporte para HMR e actualización en caliente de entradas):

```sh
bun dev Copy
```

- Accédese sempre ao navegador mediante `http://127.0.0.1:3000` (empregando `127.0.0.1` en lugar de `localhost`).

## 3. Lista de comprobación de aceptación no navegador

- Comprobar que a consola e as peticións de rede non conteñan erros 4xx/5xx nin excepcións de scripts.
- Néboa barra de deslizamento horizontal nin desbordes en escritorio (`1280x800`) nin en móbil (`390x844`).
- Ao cambiar entre distintos idiomas (p. ex., chinés / inglés / xaponés / árabe RTL), os títulos, botóns e textos de estado da demo actúanse no propio lugar de forma síncrona.
- As linguetas, a selección desplegable, a apertura de diálogos e o peche con Esc/overlay, a retroalimentación ao copiar, a filtración por busca e a navegación por teclado actívanse todas correctamente.
- A liña dos bordes das listas de tarxetas, dos campos de entrada, das caixas de código e dos botóns de icono está aliñada, sen apilamento nin rotura de liña non desexada no texto.
