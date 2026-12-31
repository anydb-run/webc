# Proceso de desenvolvemento de compoñentes

Arquitectura de compoñentes reutilizables en catro niveis e ciclo pechado de desenvolvemento.

## 1. Estratificación e reutilización de código común

- Capa de primitivas da plataforma [pkg/](../../../pkg/): alóga as primitivas do compilador e do tempo de execución, así como as ferramentas de compilación; non inclúe temas visuais nin lóxica de negocio
- Capa de utilidades en JS puro (`ui/<name>/`, nomenclatura camelCase, como [dom](../../../ui/dom/), [key](../../../ui/key/), [lazyMount](../../../ui/lazyMount/), [link](../../../ui/link/), [outTap](../../../ui/outTap/), [router](../../../ui/router/), [rx](../../../ui/rx/), [scrollHide](../../../ui/scrollHide/), [scrollSpy](../../../ui/scrollSpy/), [store](../../../ui/store/)): alóga comportamentos e lóxica de utilidades en JS puro reutilizables entre compoñentes; non inclúe `_.styl` nin `demo/`, e pode participar como módulo de primeira clase en `webc add` ou importarse como ficheiro único mediante CDN. No sitio de demostración, organízase por finalidade en categorías como «Scripts puros» ou «Pedidos e enrutamento»
- Capa de compoñentes de estilo básico (clase `style`, nomenclatura en CamelCase): por exemplo, [Lg](../../../ui/Lg/) (tokens de deseño e material de vidro), [Bg](../../../ui/Bg/) (fondo de teaído sen costuras), [Btn](../../../ui/Btn/) (sistema unificado de botóns), [Badge](../../../ui/Badge/), [DocGrid](../../../ui/DocGrid/), [Load](../../../ui/Load/); `_.js` non contén ningunha exportación de JS, só realiza as importacións con efectos secundarios do seu propio `_.styl` e dos compoñentes de estilo básico
- Nivel de compoñentes de interacción e contido (clase `ui`, nomenclatura PascalCase): reutiliza compoñentes de estilos básicos e módulos de utilidades en JS puro; exporta interfaces de montaxe baseadas en funcións puras e devolve un manipulador de desmontaxe ou un conxunto de control (nuns tuplas con varios manipuladores, `unmount` vai ao final; catro ou máis elementos, devólvese un obxecto con nomes)
- Nivel de montaxe do sitio de demostración [site/](../../../site/): conserva a configuración de páxina [site.nt](../../../site/site.nt), a estrutura Pug e os scripts de entrada; toda a interacción xeral, as primitivas e a composición descéndense a `ui/` ou `pkg/`
- Deseño compartido para demostracións [ui/_demo/](../../../ui/_demo/): o directorio co prefixo `_` utilízase nos `demo/` dos compoñentes para reutilizar funcións de xeración de datos de exemplo e estilos de deseño comúns (como `.DemoRow`, `.DemoCol` e `.DemoMsg`); o proceso de compilación e distribución ignora automaticamente os directorios co prefixo de guion baixo

## 2. Andamio e planificación do directorio

- Antes de crear algo novo, consulta os compoñentes xa existentes en [ui/](../../../ui/) e o [índice de compoñentes](../README.md#内置组件); prioriza a reutilización ou ampliación das capacidades básicas dispoñibles.
- O andamio actualízase automaticamente [grupo de compoñentes](../../../site/compGroup.js). As ferramentas en camelCase baixo van a `cat_js`, e os compoñentes en CamelCase alto van a `cat_ui`; tamén se pode especificar un grupo existente con `--cat`. Executa `bun new motionCurve` no directorio raíz do repositorio para crear un compoñente de script puro en camelCase baixo. O andamio só xera `_.js` e `i18n/zh/README.md`. Substitúe as funcións de exemplo e verifica por separado a importación independente e a chamada real. Podes consultar [ease](../../../ui/ease/) e [textSegment](../../../ui/textSegment/).
- Os compoñentes con estilos e demostracións usan nomenclatura en camelCase maiúsculo; executa o seguinte comando para xerar o directorio completo.

```sh
bun new Alert
```

- Convención da estrutura de directorios:
  - `ui/<Comp>/_.js`: entrada principal do compoñente
  - `ui/<Comp>/_.styl`: estilos do compoñente
  - `ui/<Comp>/demo/`: entrada independente de previsualización e entradas de demostración en `demo/i18n/zh/_.nt` (ignoradas automaticamente por `dl`/`pub` e `add`)
  - `ui/<Comp>/i18n/zh/_.nt`: entradas en chinés do compoñente (só se coloca o texto empregado polo propio compoñente)
  - `ui/<Comp>/i18n/zh/README.md`: documentación en chinés do compoñente
  - `ui/<Comp>/svg/`: iconas SVG propias do compoñente (créanse segundo sexa necesario)

## 3. Escritura da lóxica do compoñente (`ui/<Comp>/_.js`)

- Antes do desenvolvemento, lée as [normas de código JS](../../../skill/js.md) (funcións puras sen `class`, funcións frecha, declaracións `const` agrupadas, variables de lista que rematan en `_li`, comentarios en inglés).
- Os nodos, as consultas e a limpeza importanse de forma unificada como primitivas desde [dom](../../../ui/dom/) (`../dom/_.js`):
  - Contenedores e etiquetas: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Operacións e consultas: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Eventos e desinstalación: `$on`, `$esc`, `$root`, `$un` (axunta varias funcións de desinstalación e garante unha limpeza idempotente), `$unPush` (só recolle manillares opcionais de desinstalación de tipo función)
- Queda prohibido chamar directamente a `document.createElement`; ao limpar ou substituír subnodos dunha lista dinámica, usa `$rm` ou `$clear`, non confíes en `.textContent = ''`, para garantir un comportamento coherente tanto no navegador como nos entornos de proba headless.
- Os compoñentes non poden enviar directamente solicitudes de negocio. As interfaces obrigatórias pásanse por posición a `init(load, submit)`; os callbacks dunha mesma función opcional pásanse por posición de xeito a `setXxx(a, b, c)`, rexístrandose e desrexístrandose como un conxunto completo. Os exemplos proveden datos locais; os sitios formais inxectan eles mesmos os callbacks de solicitudes. Para un exemplo completo, véxase a [Guía de desenvolvemento de compoñentes](../../../skill/webc.md).
- Os compoñentes que aceptan listas ou etiquetas externas deben admitir un cargador `(lang) => ...` ou ofrecer un manipulador de actualización no lugar como `init(title, item_li)`; o estado independente actualízase mediante `setActive`, garantindo que o cambio de idioma se sincronice sen recargar a páxina e que se manteña o estado da interacción do usuario (consulte as [Normas de internacionalización e documentación](./i18n.md) para máis detalles).
- As dependencias entre compoñentes importanse directamente mediante rutas relativas (por exemplo, `import '../Btn/_.js'` ou `import scrollHide from '../scrollHide/_.js'`); [dl.js](../../../pkg/cli/src/cmd/dl.js) e `webc add` resolverán automaticamente as dependencias transitivas.

## 4. Escritura dos estilos e iconas (`ui/<Comp>/_.styl`)

- Segue as [normas de deseño de estilos e lenzo sen costuras](./styl.md); prioriza a reutilización dos tokens de variable `Lg` e das clases `Btn`/`Badge`, e queda prohibido usar `@import` entre compoñentes.

## 5. Escritura das demostracións independentes e da documentación

- Consulta a [guía de demostración e depuración](./demo.md) para as normas de demostración, e as [normas de multilingüismo e documentación](./i18n.md) para as normas das entradas e do README.

## 6. Probas e aceptación visual

1. Añade probas de unidade dos novos compoñentes en [ui.component.test.js](../../../test/ui.component.test.js); cando haxa adicións ou eliminacións no directorio `ui/` ou modificacións nas dependencias entre compoñentes, actualiza de forma sinxronizada [site.test.js](../../../test/site.test.js), [dist.test.js](../../../test/dist.test.js) e [cli.test.js](../../../test/cli.test.js).
2. Executa `bun test` para verificar o comportamento dos compoñentes, a construción en dúas etapas (`dl` -> `pub`), a instalación das dependencias `add` e a construción do sitio de demostración.
3. Executa `bun dev <Comp>` e `bun dev`, abre `http://127.0.0.1:3000` no navegador e verifica o escritorio (`1280x800`) e o móbil (`390x844`).

## 7. Revisión e tradución multilingüe

- Revisa o código duplicado e os conflitos de nomes de clase, en conformidade coas [Convencións de código JS](../../../skill/js.md) e as [Directrices de estilo e deseño continuo](./styl.md).
- Despois de confirmar a versión definitiva da documentación e dos termos en chinés, executa `bun run tran` para xerar simultaneamente as versións nos restantes idiomas.
