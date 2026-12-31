# WebC · Marco de compoñentes web

Sistema extremadamente minimalista de compoñentes web funcionais sen marco, xunto cunha cadea de ferramentas para a creación de sitios estáticos multilíngues.

Cada módulo dispón dun directorio independente que contén o código fonte, os estilos, as entradas multilíngues e o punto de entrada de vista previa; pódese construír como un produto ESM nativo sen dependencias npm, descargable e modificable directamente ou importable mediante un enderezo en liña.

O compilador usa [Yuku](https://www.npmjs.com/package/yuku) para identificar e reescribir as chamadas a `$i18n`. Durante o desenvolvemento, os nomes das teclas obtéñense mediante palabras; na publicación, obtéñense mediante índices. Ao cambiar de idioma, o texto da interface actualízase no mesmo lugar.

## Comezo rápido

Instala a ferramenta de liña de comandos global (é necesario instalar antes [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

Inicializa o sitio, crea compoñentes, visualízao localmente, incorpora compoñentes públicos baixo demanda e constrúe o sitio estático:

```sh
# Inicializa un novo sitio no directorio do espazo de traballo (clona/actualiza webc e skill en paralelo e crea ligazóns simbólicas relativas automaticamente)
webc init my-site

# Crear o esqueleto dun novo compoñente
webc new Alert

# Arrancar o sitio de demostración ou a vista previa dun compoñente (accede a http://127.0.0.1:3000)
webc dev
webc dev Copy

# Descargar os compoñentes públicos e as súas dependencias a ext/webc (non modifica package.json)
webc add Copy Toast

# Construción en dous pasos do paquete de compoñente independente (dist/dl para descargar o código fonte, dist/pub para importación en liña e paquete npm)
webc dl
webc pub

# Construír e ver en vista previa o sitio estático
webc site --preview
```

Tambén é posible importar directamente os produtos do segundo paso de construción no navegador ou no código frontal (os compoñentes puramente de estilo só se importan como efecto secundario):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

Ao desenvolverse no repositorio de código fonte de WebC:

```sh
bun i
bun dev
bun test
```

## Navegación da documentación

Ponte en marcha rapidamente:

- [Crear e desenvolver un sitio](./start/init.md): instalación das ferramentas, inicialización do sitio, funcións dos directorios e comandos de desenvolvemento local
- [Configuración do sitio e organización da documentación](./start/site.md): rutas de `site.nt`, agrupación de `index.nt` e `name.md` e sobrescritura de plantillas
- [Reutilización de compoñentes e xestión de ligazóns simbólicas](./start/add.md): reutilización de compoñentes públicos e dependencias transitivas mediante ligazóns simbólicas con `webc add`

Desenvolvemento de compoñentes:

- [Fluxo de desenvolvemento de compoñentes](./guide/dev.md): arquitectura de reutilización en catro capas, creacción de andamios, redacción de lóxica e fluxo de validación
- [Estilos e norma de deseño sen costuras](./guide/styl.md): sistema base de `Lg`/`Bg`/`Btn`, prevención de conflitos de nomes de clase e norma de vidro líquido
- [Guión de redacción e depuración de demostracións](./guide/demo.md): vista previa sen backend, multilingüismo baixo demanda, actualización en quente e lista de validación no navegador
- [Multilingüismo en tempo de compilación e norma documental](./guide/i18n.md): formato das entradas, macro `$i18n`, actualización de fontes de datos dinámicas e tradución automática con `webc tran`
- [Páxina de compoñentes](../../ui/): explorar todos os módulos publicados e demostracións interactivas en tempo real

Construción e colaboración:

- [Distribución en dous pasos e importación en liña de compoñentes](./ship/pack.md): `webc dl`, `webc pub`, importación mediante URL en liña e compilación independente de entradas
- [Construción e despliegue de sitios estáticos](./ship/deploy.md): tres modos —`page`, `s3`, `app`—, xeración de índices e portas de validación antes do envío
- [Colaboración con IA e norma Skill](./ship/skill.md): conexión automática de `webc.skill`, lista de normas e ciclo pechado de colaboración

## Estrutura de paquetes e directorios

- [@webc.site/3d](../../pkg/3d/): compresor de shaders WGSL, cargador de Rspack e ferramentas de validación WebGPU; ver a [documentación de ferramentas 3D](../../pkg/3d/i18n/zh/README.md) en detalle
- [@webc.site/cli](../../pkg/cli/): andamios, depuración, tradución, distribución en dous pasos, descarga de compoñentes e liña de comandos para a creación de sitios; ver a [documentación da liña de comandos](../../pkg/cli/i18n/zh/README.md) en detalle
- [@webc.site/compile](../../pkg/compile/): compilador de árbores sintácticas de `$i18n`, escáner de dependencias e validador de paquetes lingüísticos `.nt`
- [@webc.site/pugc](../../pkg/pugc/): compilador de plantillas isostructurais de Pug, xera HTML de lado servidor e módulos DOM incrementais de lado navegador
- [@webc.site/rsbuild](../../pkg/rsbuild/): plugin de [Rsbuild](https://rsbuild.dev/) que integra validación de Stylus, xerador de arranque e transformación de compilación de `$i18n`
- [@webc.site/site](../../pkg/site/): motor de sitios estáticos e paquetes lingüísticos multilíngues baseado en Pug e Markdown; ver a [interface de construción de sitios](../../pkg/site/i18n/zh/README.md) en detalle

Funcións dos directorios:

- `ui/<nodo_módulo>/`: todos os módulos de primeira clase que se poden citar e descargar de forma independente, clasificados en ferramentas JS puras (nomenclatura camelCase), estilos base (punto de entrada de só efecto secundario en PascalCase) e compoñentes interactivos, tipográficos e tridimensionais (PascalCase, inclúen `demo/` e `i18n/<idioma>/`). Véxase a lista completa na [páxina de compoñentes](../../ui/).
- `site/`: capa de ensamblaxe do sitio de demostración, baseada en [site.nt](../../site/site.nt) e plantillas de Pug para montar o esqueleto global e as illas interactivas.

## Norma Skill orientada á intelixencia artificial

O repositorio compartido de especificacións `webc.skill` recolle regras refinadas destinadas a axentes de programación. Executar `webc init my-site` ou executar `bun i` nun sitio descendente (o que activa `webc hook install`) fará que se clone ou actualice en paralelo o directorio pai `../webc` e `../skill`, e que se creen automaticamente ligazóns simbólicas relativas. Para consultar a lista completa de especificacións e o fluxo de colaboración, véxase [Colaboración en intelixencia artificial e especificacións de Skill](./ship/skill.md). Antes de comezar o desenvolvemento, execute [`./misc/compList.js`](../../misc/compList.js) no directorio raíz de WebC para ver os compoñentes xa existentes.

## Probas e validación

No directorio raíz do repositorio executa `bun test` e `bun run check`, que cubren a reescritura en tempo de compilación de `$i18n`, o illamento das fronteiras de dependencias, o tempo de execución de compoñentes headless, os analizadores Markdown e MathML, a construción de distribución en dous pasos e a construción de sitios estáticos. Para o uso da tradución e do despliegue, ver [Multilingüismo en tempo de compilación e norma documental](./guide/i18n.md), [Construción e despliegue de sitios estáticos](./ship/deploy.md) e [Documentación da liña de comandos](../../pkg/cli/i18n/zh/README.md).
