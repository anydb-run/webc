# webc

Sistema de compoñentes funcionais sen marco e cadea de ferramentas de construción para Web e Lynx.

Cada compoñente gardase nun directorio independente co código fonte, os estilos, as entradas multilingües e a entrada de previsualización; a fase de construción permite xerar produtos ESM nativos sen ningunha dependencia npm, que poden descargarse e modificarse directamente ou importarse mediante unha URL en liña `import`.

Baseado en [oxc-parser](https://www.npmjs.com/package/oxc-parser), reescribe en tempo de compilación as chamadas `$i18n` en accesos a paquetes de lingua que leen por índice de posición, actualizando o texto da interface in situ ao cambiar

Na fase de desenvolvemento, as entradas de texto cárzanse baixo demanda por compoñente e admiten actualización en quente; os paquetes de publicación independente cargan a lingua correspondente baixo demanda por compoñente; a construción do sitio completo combínase por lingua en ficheiros con hash de contido, con opción de subir a almacenamento de obxectos ou escribir nun directorio local.

## Instalación

Instalación global da ferramenta de liña de comandos (é necesario instalar antes [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Uso

Crear compoñentes, iniciar a previsualización do sitio de demostración, construción en dous pasos de paquetes de compoñentes independentes e descargalos no proxecto consumidor:

```sh
# Crear o andamiaxe dun novo compoñente
webc new Alert

# Iniciar a previsualización do sitio de demostración de todos os compoñentes
webc dev

# Iniciar a depuración illada dun compoñente (opcional activar o fluxo de depuración Lynx)
webc dev Copy --lynx

# Primeiro paso: construír compoñentes descargables, lexibles e sen dependencias de npm en dist/dl
webc dl

# Segundo paso: construír dende dist/dl un paquete de dous niveis con referencia por URL en liña e publicación en npm en dist/pub
webc pub

# Descarga sen dependencias de npm de compoñentes e as súas dependencias desde un CDN ou directorio local a src/ui (sen modificar package.json)
webc add Copy Toast -o src/ui

# Construír recursos de produción do sitio completo e paquetes de lingua con hash de contido
webc build --target all
```

Tamén é posible importar directamente os artefactos do segundo paso mediante URL en liña nun navegador ou código de front-end:

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## Estrutura dos paquetes

- [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli): ferramenta de liña de comandos, con andamiaxe, depuración, tradución, construción en dous pasos, descarga sen npm e empaquetado do sitio completo integrados
- [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile): compilador de árbore sintáctica abstracta para `$i18n`, escaneador de dependencias de importación e validador de compilación de paquetes de lingua `.nt`
- [@webc.site/i18n](https://www.npmjs.com/package/@webc.site/i18n): xestión de estado multilingüe, bus global entre instancias, difusión entre pestanas e cargador de tempo de execución para dous lados
- [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild): plugin de [Rsbuild](https://rsbuild.dev/) que unifica a configuración de construción de Web e [Lynx](https://lynxjs.org/) e o middleware do sitio de demostración
- [@webc.site/web](https://www.npmjs.com/package/@webc.site/web): operacións nativas de nodo no navegador, inxección de estilos, asociación de eventos, portapapeis e primitivas de barra de desplazamento virtual
- [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx): primitivas de nodo aliñadas en dous lados baseadas na PAPI de elementos Lynx e puinte de dous fíos entre o principal e o de fondo
- [@webc.site/rx](https://www.npmjs.com/package/@webc.site/rx): contedor reactivo de valores minimalista baseado en funcións puras e primitivas de subscrición derivada

## Directorio de compoñentes

Cada compoñente atópase baixo `ui/<nome_do_compoñente>/` e contén en si mesmo todos os recursos de tempo de execución e documentación:

- `_.js`: punto de entrada principal do compoñente, exporta a función de montaxe `(dom, ...args) => unmount`
- `_.styl`: estilos de [Stylus](https://stylus-lang.com/) escritos no alcance do nome de clase raíz do compoñente, sen `@import` entre compoñentes
- `i18n/<lingua>/_.nt`: entradas de texto chavas-valor aplanadas nun único nivel, con interpolación de plantillas de [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
- `i18n/<lingua>/README.md`: documentación descritiva do compoñente, a primeira liña de título úsase como resumo no índice do sitio de demostración
- `demo/`: punto de entrada de previsualización independente, ignórase automaticamente ao construír o paquete de descarga independente

## Compoñentes integrados

- [Box](https://atomgit.com/anydb/webc/tree/main/ui/Box): tarxeta contenedora con etiqueta e descrición en varias liñas
- [Copy](https://atomgit.com/anydb/webc/tree/main/ui/Copy): botón de copia cun só toque, con indicador de estado e reinicio automático
- [I18n](https://atomgit.com/anydb/webc/tree/main/ui/I18n): selector de lingua en desplegable
- [Scroll](https://atomgit.com/anydb/webc/tree/main/ui/Scroll): contenedor con barra de desplazamento flotante personalizada, multiplataforma
- [Tab](https://atomgit.com/anydb/webc/tree/main/ui/Tab): panel de pestanas con conmutación de estado
- [Toast](https://atomgit.com/anydb/webc/tree/main/ui/Toast): notificación leve na parte superior, con peche automático, substitución por cola e saída ao premer Esc

## Configuración de tradución

Ao executar `webc tran` ou ao pasar `--tran` no comando de construción, tradúcese os entradas `.nt` e a documentación mediante [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Exemplo de `i18n.nt` no directorio raíz do repositorio:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: comodín do directorio a escanear e traducir
- `from`: código da lingua orixe
- `to`: lista de códigos de lingua obxectivo; ao omitila, tradúcese a todas as linguas obxectivo integradas na ferramenta

Para a descrición das interfaces de cada subpaquete e a lista completa de parámetros da liña de comandos, ver a documentación de [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli).
