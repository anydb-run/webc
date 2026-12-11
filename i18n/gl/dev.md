# Proceso de desenvolvemento de compoñentes

Arquitectura de compoñentes reutilizables en catro niveis e ciclo pechado de desenvolvemento.

## 1. Estratificación e reutilización de código común

- Nivel de primitivas da plataforma [pkg/](../../pkg/): almacén de primitivas do DOM, reactividade, compilador e ferramentas de construción; non se escriben temas visuais nin lóxica de negocio
- Nivel de utilidades en JS puro (`ui/<name>/`, nomenclatura camelCase, como [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [pjax](../../ui/pjax/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)): almacén de comportamentos e lóxica de utilidades en JS puro reutilizables entre compoñentes; non inclúe `_.styl` nin `demo/`, pode actuar como módulo de primeira clase en `webc add`, na importación mediante un único ficheiro CDN e na clasificación «Utilidades en JS puro» do sitio de demostración
- Capa de compoñentes de estilo básico (clase `style`, nomenclatura en CamelCase): por exemplo, [Lg](../../ui/Lg/) (tokens de deseño e material de vidro), [Bg](../../ui/Bg/) (fondo de teaído sen costuras), [Btn](../../ui/Btn/) (sistema unificado de botóns), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); `_.js` non contén ningunha exportación de JS, só realiza as importacións con efectos secundarios do seu propio `_.styl` e dos compoñentes de estilo básico
- Nivel de compoñentes de interacción e contido (clase `ui`, nomenclatura PascalCase): reutiliza compoñentes de estilos básicos e módulos de utilidades en JS puro; exporta interfaces de montaxe baseadas en funcións puras e devolve un manipulador de desmontaxe ou un conxunto de control (nuns tuplas con varios manipuladores, `unmount` vai ao final; catro ou máis elementos, devólvese un obxecto con nomes)
- Nivel de montaxe do sitio de demostración [site/](../../site/): conserva a configuración de páxina [site.nt](../../site/site.nt), a estrutura Pug e os scripts de entrada; toda a interacción xeral, as primitivas e a composición descéndense a `ui/` ou `pkg/`
- Composición de demostración compartida [ui/_demo/](../../ui/_demo/): o directorio co prefixo `_` úsase só para que `demo/` dos compoñentes reutilice estilos de disposición comúns (como `.DemoRow`, `.DemoCol`, `.DemoMsg`); o proceso de compilación e distribución ignora automaticamente os directorios con prefixo de guion baixo

## 2. Andamio e planificación do directorio

- Antes de crear algo novo, consulta os compoñentes xa existentes en [ui/](../../ui/) e o [índice de compoñentes](./README.md#内置组件); prioriza a reutilización ou ampliación das capacidades básicas dispoñibles.
- Executa o comando para xerar a estrutura do directorio; o nome do compoñente emprega PascalCase:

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

- Antes do desenvolvemento, lée as [normas de código JS](../../skill/js.md) (funcións puras sen `class`, funcións frecha, declaracións `const` agrupadas, variables de lista que rematan en `_li`, comentarios en inglés).
- Os nodos, as consultas e a limpeza importanse de forma unificada como primitivas desde [dom](../../ui/dom/) (`../dom/_.js`):
  - Contenedores e etiquetas: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Operacións e consultas: `$txt`, `$cls`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Eventos e desmontaxe: `$on`, `$esc`, `$root`, `$un` (axunta varias funcións de desmontaxe e garante unha limpeza idempotente)
- Queda prohibido chamar directamente a `document.createElement`; ao limpar ou substituír subnodos dunha lista dinámica, usa `$rm` ou `$clear`, non confíes en `.textContent = ''`, para garantir un comportamento coherente tanto no navegador como nos entornos de proba headless.
- As interfaces de datos desacóplanse do backend; a obtención de datos e as devolucións de chamada do estado pásanse mediante parámetros. Os compoñentes que acepten listas ou etiquetas externas deben admitir un cargador `(lang) => ...` ou ofrecer manipuladores de actualización no sitio como `setList`/`setLabels`/`setTitle`, para garantir que os cambios se sincronicen sen recargar ao cambiar de idioma e que se manteña o estado de interacción do usuario (consulta [Normas de multilingüismo e documentación](./i18n.md) para máis detalles).
- As dependencias entre compoñentes importanse directamente mediante rutas relativas (por exemplo, `import '../Btn/_.js'` ou `import scrollHide from '../scrollHide/_.js'`); [dl.js](../../pkg/cli/src/cmd/dl.js) e `webc add` resolverán automaticamente as dependencias transitivas.

## 4. Escritura dos estilos e iconas (`ui/<Comp>/_.styl`)

- Segue as [normas de deseño de estilos e lenzo sen costuras](./styl.md); prioriza a reutilización dos tokens de variable `Lg` e das clases `Btn`/`Badge`, e queda prohibido usar `@import` entre compoñentes.

## 5. Escritura das demostracións independentes e da documentación

- Consulta a [guía de demostración e depuración](./demo.md) para as normas de demostración, e as [normas de multilingüismo e documentación](./i18n.md) para as normas das entradas e do README.

## 6. Probas e aceptación visual

1. Engade probas unitarias para o novo compoñente en [ui.components.test.js](../../test/ui.components.test.js); cando se engadan ou eliminen ficheiros no directorio `ui/` ou cambien as dependencias entre compoñentes, actualiza tamén [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) e [cli.test.js](../../test/cli.test.js).
2. Executa `bun test` para verificar o comportamento dos compoñentes, a construción en dúas etapas (`dl` -> `pub`), a instalación das dependencias `add` e a construción do sitio de demostración.
3. Executa `bun dev <Comp>` e `bun dev`, abre `http://127.0.0.1:3000` no navegador e verifica o escritorio (`1280x800`) e o móbil (`390x844`).

## 7. Revisión e tradución multilingüe

- Revisa o código duplicado e os conflitos de nomes de clase, en conformidade coas [Convencións de código JS](../../skill/js.md) e as [Directrices de estilo e deseño continuo](./styl.md).
- Despois de confirmar a versión definitiva da documentación e dos termos en chinés, executa `bun run tran` para xerar simultaneamente as versións nos restantes idiomas.
