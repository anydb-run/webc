# @webc.site/3d

Compressor de WGSL, cargador de Rspack e ferramenta de referencia de validación WebGPU para recursos 3D de WebC. Sen dependencias en tempo de execución; o navegador non precisa decodificación.

A vista previa de compoñentes e a construción do sitio comparten a lóxica de compresión de sombreadores. A entrada da vista previa xérase en memoria, sen escribir scripts temporais. O script utiliza o compresor mediante a exportación por defecto `import pack from '@webc.site/3d'`.

## Instalación e compresión automática

Instálase como dependencia de desenvolvemento opcional:

```sh
bun i -D @webc.site/3d
```

Cando o proxecto ten instalado `@webc.site/3d`, `@webc.site/rsbuild` usará automaticamente `@webc.site/3d/loader.js` para comprimir todos os ficheiros `*.wgsl.js` durante a construción de produción; os sitios sen ese paquete instalado non se ven afectados.

## Liña de comandos

- `webc-3d mesh <directorio de activos...>`: comprobar o índice xerado, os límites de segmentación e a compatibilidade con Safari, sen necesidade de abrir o navegador
- `webc-3d pack <shader.wgsl.js> [-o <out>]`: comprime o shader e mostra o tamaño en raw / gzip / Brotli e a proporción de compresión
- `webc-3d check <shader.wgsl.js...>`: úsase `--browser chrome|webkit|safari|both|all` para seleccionar o navegador (por defecto `chrome`; `both` corresponde a `chrome` sen cabeza e `webkit` desligado de pantalla), compílase simultaneamente o estado expandido e o compactado, e, se hai erros ou avisos, sae cun código de estado non nulo
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]`: lese `bench.js` no directorio de activos e mide o tamaño dos shaders, a inicialización, o tempo de CPU e o tempo de WebGPU
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]`: exporta capturas de pantalla de cada fase segundo `bench.js`; ao especificar `--diff`, emite estatísticas do erro de píxeis
- `webc-3d preview <assetDir> [-p 3200]`: inicia un servizo de vista previa en tempo real con alternancia de fondo claro/escuro e mostraxe da taxa de fotogramas
- `webc-3d audit <target>`: comproba o directorio de compilación ou a URL; por defecto empregase `chrome` sen cabeza, e pódese usar `--browser webkit` para WebKit desligado de pantalla en macOS ou `--browser both` para ambos os motores sen cabeza; úsase `--paths` para especificar páxinas, `--viewports` para marcos visuais e `--wait` para os milisegundos a agardar unha vez listo; a portada con títulos estereoscópicos verifica o contraste dos glifos rematado o contorno (no modo URL non se poden captar erros da fase inicial de carga)
- `webc-3d verify ui/Captcha3d -o /tmp/captcha-check` Valida o compoñente directamente, omitindo a construción do sitio e a auditoría de páxinas. Para ver a animación por separado, pódese executar `webc-3d preview ui/Captcha3d` e facer clic na imaxe para repetíla. O ficheiro `bench.js` do compoñente permite especificar a altura mediante `cssHeight` e xerar bytes de exemplo en Bun a través de `fixture()`; no navegador, `poseMake(data)` recibe ese exemplo.
- `webc-3d verify <directorio_de_compilación> <directorio_de_activos...> -o <directorio_de_saída>`: antes da entrega, comproba mallas, shaders, probas de referencia, fotogramas clave e páxinas reais; na mesma pasada reutilízase un único navegador sen cabeza ou unha fiestra de automatización de Safari, e libérase ao rematar, ao reportar un erro ou ao recibir unha sinal de interrupción; por defecto úsase o dobre motor sen cabeza `both` (`chrome` + `webkit` desligado de pantalla), e só se abre unha fiestra real de Safari cando se especifica explícitamente `--browser safari` ou `all`; admítese `WEBC_SAFARI_DRIVER=mcp` para invocar o controlador MCP do sistema e `WEBC_SAFARI_DRIVER=tp` para validar por separado a versión de previsualización técnica; en caso de fallo, devólvease un estado non nulo
- O código fonte do controlador `webkit` desligado de pantalla atópase en `native/webkit/`; na primeira execución compílase automaticamente con `zig cc` (con retroceso a `/usr/bin/clang`) e almacénase en caché en `.cache/webkit-runner`
- Cando a automatización de Safari non estea autorizada, a ferramenta só intenta unha autorización sen interacción; se faltan permisos ou se require un contrasinal, emítese o erro directamente

## Restricións do shader

- Só se usan identificadores en inglés, constantes flotantes decimais e comentarios de liña; os comentarios de bloque farán fallar a compresión
- Consérvanse os nomes de entrada (`vertex`, `fragment`, `flatVertex`, `flatFragment`, `compute`), os nomes de atributo e os compoñentes de vector
- Despois de modificar as regras de compresión, úsen `webc-3d check` e `webc-3d shot --diff` para verificar a compilación e a equivalencia visual
