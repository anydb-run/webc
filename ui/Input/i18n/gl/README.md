# Caixa de entrada con etiquetas flotantes e efecto vidro líquido

Caixa de entrada con etiquetas flotantes implementada integramente con CSS. Cando non hai texto introducido, a etiqueta queda centrada como indicador de marcador de posición; ao obter foco ou haber contido, redúcese e ascende suavemente ata situarse na parte superior. Tamén se exporta unha función lixeira de montaxe que permite actualizar no sitio as etiquetas e os indicadores ao cambiar de idioma, sen perder o contido nin o foco da entrada.

## Puntos clave de integración

Para montar só se necesita o contedor. Por defecto, xérase un cadro de texto baleiro. `init(label, hint?)` establece nunha soa chamada a etiqueta flotante e a pista de enfoque; o valor introducido, a obrigatoriedade e o estado desactivado contrólanse directamente mediante o cadro de entrada nativo. Antes de eliminar o formulario, chámase a `unmount()`.

Para as contrasinais pódese usar [InputPassword](https://webc.site/zh/ui/InputPassword), e para os códigos de verificación, [InputCode](https://webc.site/zh/ui/InputCode). Tanto o cadro de contrasinal como o cadro de verificación vinculado a unha conta existente devolven `[input, init, unmount]`.

## Exemplo de uso

```js
const [in_email, initEmail, un_email] = Input(form, '', 'email'),
  [in_pass, initPass, un_pass] = InputPassword(form),
  [in_url, initUrl, un_url] = Input(form, DEFAULT_URL, 'url', 'Sm Mono'),
  un_t = $i18n((email, pass, pass_hint, verify_url) => {
    initEmail(email)
    initPass(pass, pass_hint(8))
    initUrl(verify_url)
  })
```

Tamén se pode escribir directamente nunha páxina HTML estática a seguinte estrutura para reutilizar os estilos CSS:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span class="LgEllipsis">Email</span>
</label>
```

## Interfaz e parámetros

- `Input(dom, val = '', type = 'text', cls = '')`: monta `<label class="Input">` en `dom` e devolve `[ipt, init, unmount]`
- `ipt`: elemento `<input>` nativo; pódense ler ou escribir directamente `.value` ou establecer `.disabled = true`
- `init(label, hint?)` actualiza o texto no mesmo lugar, conservando o contido introducido e o enfoque. Se se omite a pista, elimínase a anterior, pero consérvase o espazo necesario para os cambios de estado CSS.
- `unmount()`: desmonta o nodo e limpa os recursos

## Clases de estilo e descripción dos estados

- `.Input`: caixa de entrada flotante con efecto vidro líquido e unha altura predeterminada de `52px`; admite a localización lóxica RTL e un resplandor de foco ao pasar o rato
- `.Input.Sm`: versión compacta con `42px` de altura e cantos arredondados de `10px`, axeitada para barras de ferramentas e filas combinadas de formularios
- `.Input.Mono`: cambia o contido introducido á fonte monoespaciada `--font-mono`, mentres a etiqueta mantén a fonte sans serif habitual
- `.Input.Err`: estado de validación errónea; a borda, o resplandor de foco, o cursor e a etiqueta flotante cambian uniformemente a un vermello de advertencia
- `input:disabled`: presenta automaticamente un fondo gris semitransparente e un cursor desactivado para indicar o estado de inhabilitación

## Campo de entrada combinado

- `.InputStack` dispón os controis do formulario en vertical, facendo que as mensaxes de erro aparezan xusto debaixo do cadro de entrada correspondente. A separación pódese modificar mediante `--input-gap`.
- `.InputRow` permite mostrar o cadro de entrada en liña con controis como o selector de prefixo telefónico ou o botón de verificación; o cadro ocupa o ancho restante.
- Desde `Input/action.js` impórtase por defecto `inputAction` para usalo con [Btn](https://webc.site/zh/ui/Btn). `inputAction(dom, icon, value?, type?, cls?)` devolve `{ input, init, row, button, unmount }`. Pásase a clase de icono do botón e, a continuación, configúranse o nome accesible e o comportamento ao facer clic. O interruptor para mostrar a contrasinal e o selector de data comparten esta estrutura.
- Se á fila combinada se lle engade `.InputGroup`, a mensaxe de erro móvese á parte inferior de toda a fila. O prefixo telefónico, o botón de verificación e o interruptor para mostrar a contrasinal permanecen no seu lugar.

## Mensaxes de erro

Durante a introducción ocúltase a mensaxe anterior. Cando se perde o enfoque, compróbase o formato dos datos xa introducidos; os campos obrigatorios baleiros móstranse cando se envía o formulario ou se chama a `reportValidity()`. Se varios campos presentan erros ao mesmo tempo, o enfoque volve ao primeiro deles. As mensaxes vincúlanse ao cadro de entrada mediante `aria-errormessage`, conservando calquera `aria-describedby` xa existente.

```js
const [name, label, drop] = Input(form),
  check = () => {
    const message = name.value.includes('@') ? 'O nome de usuario non pode conter @' : ''
    inputValidity(name, message, false)
  },
  unmount = $un([$on(name, 'input', check), drop])

label('Nome de usuario')
inputRequired(name)
```

- `inputRequired(input)` marca o campo como obrigatoria. Nos cadros de texto normais que non teñan un formato personalizado, tamén se bloquea o contido composto unicamente por espazos. Nas contrasinais consérvanse os espazos introducidos polo usuario.
- `inputValidity(input, message, show?)` actualiza de inmediato a validación nativa e devolve a mensaxe actualmente mostrada. Durante a introdución, pásase `false` para adiar a visualización; en casos nos que se require unha mensaxe inmediata, como ao seleccionar un ficheiro incorrecto, pásase `true`. Ao cambiar de idioma, omítase o terceiro parámetro para conservar o estado de visualización. Unha cadea baleira elimina o erro personalizado, pero as comprobacións nativas de obrigatoriedade e formato continúan aplicándose.
- `Input` vincula automaticamente as mensaxes. Nos controis nativos independentes, pódese chamar despois de montalos a `const unbind = inputFeedback(input)`, por exemplo, no selector de ficheiros para o avatar. Antes de eliminalos, chámase a `unbind()`.
- Para os resultados determinados conxuntamente por varios campos, pódese crear un nodo de mensaxe a nivel de formulario con `errorBox('EditError')`. O formulario escribe nel o texto correspondente cando se produce un fallo, e bórrao cando se volve introducir a información ou se reintentan as accións. Os erros de rede e os fallos ao gardar non alteran a validez nativa dos campos.
