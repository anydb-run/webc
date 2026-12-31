# @webc.site/3d

CLI tool for WGSL compression, Rspack loader, and WebGPU validation benchmarks for WebC 3D assets. Zero runtime dependencies; no decoding required in the browser.

La vista previa de componentes y la construcción del sitio comparten la misma lógica de compresión de sombreadores. El punto de entrada de la vista previa se genera en memoria, sin escribir scripts temporales. El script utiliza el compresor mediante la exportación por defecto `import pack from '@webc.site/3d'`.

## Installation and automatic compression

Install as an optional dev dependency:

```sh
bun i -D @webc.site/3d
```

Once `@webc.site/3d` is installed in a project, `@webc.site/rsbuild` will automatically use `@webc.site/3d/loader.js` to compress all `*.wgsl.js` files during production builds; sites without this package are completely unaffected.

## Command line

- `webc-3d mesh <directorios de activos...>`: comprueba los índices generados, los límites de segmentación y la compatibilidad con Safari, sin necesidad de abrir un navegador
- `webc-3d pack <shader.wgsl.js> [-o <out>]`: compresses the shader and outputs raw / gzip / Brotli sizes and compression ratios
- `webc-3d check <shader.wgsl.js...>`: selecciona el navegador con `--browser chrome|webkit|safari|both|all` (por defecto `chrome`; `both` equivale a `chrome` sin interfaz y `webkit` fuera de pantalla), compila simultáneamente las variantes expandida y comprimida, y termina con un estado distinto de cero si hay errores o advertencias
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]`: lee `bench.js` dentro del directorio de assets y mide el tamaño del shader, el tiempo de inicialización y los tiempos de CPU y WebGPU
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]`: exporta capturas de cada fase según `bench.js`; si se especifica `--diff`, genera estadísticas de error de píxeles
- `webc-3d preview <assetDir> [-p 3200]`: starts a live preview server with light/dark background toggle and framerate display
- `webc-3d audit <target>`: inspecciona un directorio de compilación o una URL; por defecto usa `chrome` sin interfaz; con `--browser webkit` ejecuta WebKit fuera de pantalla en macOS y con `--browser both` ejecuta ambos motores sin interfaz; usa `--paths` para especificar páginas, `--viewports` para especificar los viewports y `--wait` para indicar los milisegundos de espera tras estar listo; la página de inicio con título estereoscópico verifica el contraste de los glifos tras finalizar el trazo (el modo URL no puede capturar errores durante la carga inicial)
- `webc-3d verify ui/Captcha3d -o /tmp/captcha-check` valida el componente directamente, omitiendo la construcción del sitio y la auditoría de páginas. Para ver la animación por separado, ejecute `webc-3d preview ui/Captcha3d`; haga clic en el cuadro para reproducirla. El `bench.js` del componente permite especificar la altura mediante `cssHeight` y generar bytes de ejemplo en Bun a través de `fixture()`; en el navegador, `poseMake(data)` recibe dicho ejemplo.
- `webc-3d verify <directorio de compilación> <directorio de assets...> -o <directorio de salida>`: comprueba antes de la entrega las mallas, los shaders, los benchmarks, los fotogramas clave y la página real; en una misma ronda reutiliza una única ventana de navegador sin interfaz o de automatización de Safari y la libera al finalizar, si se produce un error o si recibe una señal de interrupción; por defecto usa el modo de doble motor sin interfaz `both` (`chrome` + `webkit` fuera de pantalla), y solo abre una ventana real de Safari cuando se especifica explícitamente `--browser safari` o `all`; admite `WEBC_SAFARI_DRIVER=mcp` para invocar el controlador MCP del sistema y `WEBC_SAFARI_DRIVER=tp` para validar por separado la versión Technical Preview; devuelve un estado distinto de cero si falla
- el código fuente del controlador `webkit` fuera de pantalla está en `native/webkit/`; en la primera ejecución se compila automáticamente con `zig cc` (con alternativa `/usr/bin/clang`) y se almacena en caché en `.cache/webkit-runner`
- Cuando la automatización de Safari no está autorizada, la herramienta solo intenta una autorización sin interacción; si faltan permisos o se solicita una contraseña, emite un error directamente

## Shader constraints

- Use only English identifiers, decimal floating-point constants, and line comments; block comments will cause compression to fail
- Preserve entry point names (`vertex`, `fragment`, `flatVertex`, `flatFragment`, `compute`), attribute names, and vector components
- After modifying compression rules, use `webc-3d check` and `webc-3d shot --diff` to verify compilation and visual equivalence
