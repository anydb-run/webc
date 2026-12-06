# Guía de escritura e depuración de demostracións

Cada compoñente ten un previzor independente autocontido en `ui/<Comp>/demo/`, sen calquera dependencia backend previa, o que facilita a depuración independente e a aceptación automatizada no navegador.

## 1. Normas de escritura de demostracións (`ui/<Comp>/demo/`)

- O ficheiro de entrada `demo/_.js` exporta unha función pura `(dom) => unmount` que limpa o compoñente e as subscricións de eventos ao desmontar.
- Os estilos de maquetación das demostracións escríbense en `demo/_.styl`; está prohibido introducir retroactivamente no `_.styl` propio do compoñente espazos, fondos ou marcos destinados ao rexistro.
- Proíbese escribir `@import '../_.styl'` ou `@import` entre compoñentes en `demo/_.styl`; o compoñente a demostrar e os seus dependents importaranse mediante `import` en JS.
- Úsese datos simulados para amosar estados esenciais e interaccións típicas, evitando elementos redundantes repetidos:
  - Non se repite no demo o nome do compoñente, descricións longas nin botóns de cambio de idioma «Chinés / Inglés»
  - A barra superior do sitio de demostración ten xa integrado [I18n](../../ui/I18n/); ao depurar un único compoñente con `bun dev <Comp>`, [dev.js](../../pkg/cli/src/cmd/dev.js) monta automaticamente o selector global de idioma no canto superior dereito
  - Os compoñentes de caixa modal (como [Box](../../ui/Box/)) actívanselle cun clique nun botón; non deben aparecer automaticamente ao montarse, cubrindo toda a páxina

## 2. Comandos de depuración local

- Iniciar o previzor do sitio de demostración de toda a biblioteca:

```sh
bun dev
```

- Iniciar o previzor illado dun só compoñente (con soporte para HMR e actualización en quente de entradas):

```sh
bun dev Copy
```

- No navegador, acédase sempre a `http://127.0.0.1:3000` (usando `127.0.0.1` e non `localhost`).
- Despois de engadir ou eliminar directorios de compoñentes en `ui/`, é necesario reiniciar `bun dev` para que a caché do índice de directorios revise de novo todos os compoñentes.

## 3. Lista de verificación de aceptación no navegador

- Verificar que na consola e nas peticións de rede non hai erros 4xx/5xx nin excepcións de scripts.
- Nin en escritorio (`1280x800`) nin en móbil (`390x844`) debe haber unha barra de scroll horizontal que se desborde.
- As pestanas, as listas desplegables, a apertura de modais e o peche con Esc/overlay, a retroalimentación de copia, o filtrado de busca e a navegación por teclado deben poder activarse correctamente.
- Listas de tarxetas, campos de entrada, bloques de código e botóns de icona: os bordes deben estar aliñados, sen apelmazamento nin saltos de liña forzosos no texto.
