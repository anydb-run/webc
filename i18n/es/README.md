# webc

Sistema de componentes funcionales sin framework y cadena de herramientas de compilación para Web y Lynx.

Cada componente se almacena en un directorio independiente con código fuente, estilos, entradas multilingües y punto de entrada de vista previa; en la fase de compilación se admite la generación de artefactos ESM nativos con cero dependencias de npm, listos para descargar y modificar o importar mediante URL en línea `import`.

Basado en [oxc-parser](https://www.npmjs.com/package/oxc-parser), reescribe en tiempo de compilación las llamadas `$i18n` como acceso a paquetes de idioma mediante índices de posición, actualizando el texto de la interfaz in situ al cambiar de idioma sin necesidad de recargar la página.

En desarrollo, las entradas se cargan bajo demanda por componente con soporte para actualización en caliente; los paquetes de publicación independiente cargan el idioma correspondiente bajo demanda por componente; la compilación completa del sitio fusiona por idioma en archivos con hash de contenido, con opción de subir a almacenamiento de objetos o escribir en un directorio local.

## Instalación

Instalación global de la herramienta de línea de comandos (requiere instalar primero [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Uso

Crear un componente, iniciar la vista previa del sitio de demostración, compilar en dos pasos un paquete de componente independiente y descargarlo en el proyecto consumidor:

```sh
# Crear el andamiaje de un nuevo componente
webc new Alert

# Iniciar la vista previa del sitio de demostración de todos los componentes
webc dev

# Iniciar depuración aislada de un solo componente (con flujo de depuración Lynx opcional)
webc dev Copy --lynx

# Paso 1: compilar un componente legible, con cero dependencias de npm, descargable en dist/dl
webc dl

# Paso 2: compilar desde dist/dl un paquete de doble capa (referencia por URL en línea y publicación en npm) en dist/pub
webc pub

# Descargar desde CDN o directorio local un componente y sus dependencias sin npm a src/ui (sin modificar package.json)
webc add Copy Toast -o src/ui

# Compilar los recursos de producción del sitio completo y los paquetes de idioma con hash de contenido
webc build --target all
```

También puede importar los

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## Estructura de paquetes

- [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli): herramienta de línea de comandos que integra scaffolding, depuración, traducción, construcción en dos pasos, descarga cero de npm y flujo de empaquetado completo del sitio
- [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile): compilador de árbol de sintaxis abstracta de `$i18n`, escáner de dependencias de importación y validador de compilación de paquetes de idioma `.nt`
- [@webc.site/i18n](https://www.npmjs.com/package/@webc.site/i18n): gestión de estado multilingüe, bus global entre instancias, difusión entre pestañas y cargador de tiempo de ejecución para ambos extremos
- [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild): complemento de [Rsbuild](https://rsbuild.dev/) que unifica las configuraciones de construcción de Web y [Lynx](https://lynxjs.org/), junto con middleware para el sitio de demostración
- [@webc.site/web](https://www.npmjs.com/package/@webc.site/web): operaciones nativas de nodos en el navegador, inyección de estilos, vinculación de eventos, portapapeles y primitivas de barra de desplazamiento virtual
- [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx): primitivas de nodos alineadas para ambos extremos basadas en Lynx Element PAPI y puente dual de hilos entre frontend y backend
- [@webc.site/rx](https://www.npmjs.com/package/@webc.site/rx): contenedor reactivo minimalista de valores con funciones puras y primitivas de suscripción derivada

## Catálogo de componentes

Cada componente se encuentra en `ui/<nombre_del_componente>/` y contiene de forma autónoma todos los recursos de tiempo de ejecución y documentación:

- `_.js`: punto de entrada principal del componente; exporta la función de montaje `(dom, ...args) => unmount`
- `_.styl`: estilos de [Stylus](https://stylus-lang.com/), escritos dentro del ámbito del nombre de clase raíz del componente, sin `@import` entre componentes
- `i18n/<idioma>/_.nt`: entradas de clave-valor planas de un solo nivel, compatibles con interpolación de plantillas de [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
- `i18n/<idioma>/README.md`: documentación descriptiva del componente; el título de la primera línea se usa para el resumen del índice del sitio de demostración
- `demo/`: punto de entrada independiente para vista previa; se omite automáticamente al construir un paquete de descarga independiente

## Componentes integrados

- [Box](https://atomgit.com/anydb/webc/tree/main/ui/Box): tarjeta contenedora con etiquetas y descripción multilínea
- [Copy](https://atomgit.com/anydb/webc/tree/main/ui/Copy): botón de copia con un clic, con indicador de estado y restablecimiento automático
- [I18n](https://atomgit.com/anydb/webc/tree/main/ui/I18n): selector desplegable de idioma
- [Scroll](https://atomgit.com/anydb/webc/tree/main/ui/Scroll): contenedor de barra de desplazamiento flotante personalizada y multiplataforma
- [Tab](https://atomgit.com/anydb/webc/tree/main/ui/Tab): panel de pestañas para alternar estados
- [Toast](https://atomgit.com/anydb/webc/tree/main/ui/Toast): notificación ligera en la parte superior; admite cierre automático, reemplazo en cola y salida al presionar Esc

## Configuración de traducción

Al ejecutar `webc tran` o al pasar `--tran` en el comando de construcción, se traducen las entradas `.nt` y la documentación mediante [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Ejemplo de `i18n.nt` en el directorio raíz del repositorio:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: comodín para los directorios a escanear para traducción
- `from`: código del idioma de origen
- `to`: lista de códigos de idiomas de destino; si se omite, se traduce a todos los idiomas de destino incluidos en la herramienta

Para las descripciones de interfaces de cada subpaquete y la lista completa de parámetros de línea de comandos, consulta la documentación de [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli).
