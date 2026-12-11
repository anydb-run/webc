# Normas de estilo e deseño sen costuras

Baseándose nos tokens de deseño de [Lg](../../ui/Lg/), o lenzo sen costuras de [Bg](../../ui/Bg/) e o sistema de botóns de [Btn](../../ui/Btn/), mantéñese un estilo sinxelo e reutilizable, sen reescribir manualmente gradientes nin dimensións.

## 1. Reutilización de compoñentes básicos de estilo e tokens de variables

- Os parámetros de cor, degradado e deseño reutilizables en varios lugares deben priorizar as variables esenciais definidas de forma compacta en `:root` mediante `Lg` (con valores predeterminados de respaldo para permitir a vista previa independente de cada compoñente); os valores visuais locais empregados unicamente nun compoñente escríbense directamente no ficheiro `_.styl` do compoñente:
  - Niveis de cor: `var(--c-ink, #111)`, `var(--c-txt, #333)`, `var(--c-sub, #666)`, `var(--c-meta, #86868b)`, `var(--c-line, #00000014)`
  - Énfase e retroalimentación: `var(--c-main, #0071e3)`, `var(--c-ok, #0a7c50)`, `var(--c-err, #dc2626)`
  - Superficies e títulos: `var(--bg-glass)`, `var(--bg-main)`, `var(--bg-head)`, `var(--sh-head)`
  - Ritmo de deseño: `var(--w-max)`, `var(--pad-x)`, `var(--inset-x)`, `var(--sp-sec)`
- Os estilos de botóns unícanse en JS mediante `import '../Btn/_.js'` e reutilízase os nomes de clase; queda prohibido reescribir as dimensións ou o fondo dos botóns nos compoñentes de negocio ou en `demo/_.styl`:
  - `.Btn` / `.Btn.Main` / `.Btn.Err`: botóns estándar, de cor principal e de advertencia
  - `.BtnC`: botón circular flotante de ferramentas de `44x44px` (compartido por `Back`, `I18nBtn` e `SearchBtn`)
  - `.BtnIco`: botón de icona en liña de `32x32px` (con `flex-shrink: 0` automático para evitar compresión e saltos de liña)
- O fondo de depuración de páxinas ou compoñentes individuais unícase en JS mediante `import '../Bg/_.js'` para reutilizar o lenzo de seda suave sen costuras, sen copiar nin pegar fondos degradados.

## 2. Ámbito e prevención de conflitos entre nomes de clase

- Todos os estilos escríbense baixo o nome de clase raíz do propio compoñente (por exemplo, `.Card`, `.Tab`, `.Box`).
- Queda terminantemente prohibido que os nomes de clase dos subelementos internos dun compoñente coincidan cos nomes de clase raíz doutros compoñentes, para evitar interferencias de estilos ao montalos en combinación:
  - O contido do panel emerxente de `Box` usa `.BoxCard`, sen que coincida con `.Card` do compoñente `Card`
  - A barra de pestañas de `Tab` usa `.TabNav`, sen que coincida con `.Nav` do compoñente `Nav` (para evitar herdar `pointer-events: none`)
  - A entrada de demo `Scroll` usa `.Item`, non comparte nome con `.Card`
- Proíbase o `@import` entre compoñentes en `_.styl` ou `demo/_.styl`; os estilos dependentes introdúcense automaticamente mediante JS `import '../Other/_.js'`.

## 3. Detalles do deseño de vidro líquido sen costuras

- Eliminar a anidación de caixas brancas grandes: o contido dispónse directamente sobre a canva fluida `Bg`, evitando paneis brancos pesados e barras superiores brancas a toda a largura.
- Os menús desplegables deben empregar a capa flotante de vidro esmerilado personalizada `.SelMenu` de [Select](../../ui/Select/), evitando que apareza directamente o menú negro nativo do navegador `<select>`, que estragaría a calidade visual.
- Detalles do móbil e de aliñación:
  - O contedor de lista `.CardLi` dentro da ventá emerxente de busca e o campo de entrada superior `.SearchHead` manteñen aliñación dos bordes esquerdos e dereitos cun desprazamento cero
  - No móbil, a ventá emerxente de busca alíñase arriba para evitar o teclado virtual; a fonte do campo de entrada non inferior a `16px` para evitar o zoom automático de iOS
  - A grella en pantallas estreitas recolle automaticamente nunha columna, asegurando que `scrollWidth <= innerWidth` na páxina

## 4. Requisitos de escritura de Stylus, tipos de letra e recursos

- Prohíbese establecer `font-family` nos ficheiros `.styl` dos compoñentes habituais e de `demo/`; os tipos de letra variables en liña de todo o sitio inxéctanse de forma unificada mediante o campo `css:` de [site.nt](../../site/site.nt) (por defecto, carga os tipos sen remates `t` e monoespaaciados `c` do paquete de tipos `18s`); [Bg](../../ui/Bg/) establece de forma unificada, mediante `@layer base`, o tipo de letra global, a herdanza dos tipos de letra dos controis de formulario e a clase de utilidade monoespaaciada `.Mono` (para mostras ou introducións monoespaaciadas, engádese uniformemente a clase `Mono` ou empréganse `<code>`/`<pre>`).
- Escribir propiedades CSS estándar, sen prefixes `-webkit-` manuais; os tamaños en píxeis deben ser enteiros en `px` cando sexa posible.
- Stylus só usa sangría básica e variables; están prohibidas as funcións personalizadas ou os mixins complexos.
- Os iconos dos compoñentes colócanse en `ui/<Comp>/svg/`, refírense en `_.styl` mediante a ruta relativa `./svg/xxx.svg`; `webc dl` e `webc pub` escanean, inlian ou extraen e deduplican automaticamente.
