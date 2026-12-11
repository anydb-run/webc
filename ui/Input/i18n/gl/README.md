# Caixa de entrada con etiquetas flotantes e efecto vidro líquido

Caixa de entrada con etiquetas flotantes implementada integramente con CSS. Cando non hai texto introducido, a etiqueta queda centrada como indicador de marcador de posición; ao obter foco ou haber contido, redúcese e ascende suavemente ata situarse na parte superior. Tamén se exporta unha función lixeira de montaxe que permite actualizar no sitio as etiquetas e os indicadores ao cambiar de idioma, sen perder o contido nin o foco da entrada.

## Exemplo de uso

```js
const [in_email, setEmail, un_email] = Input(form, '', 'email'),
  [in_pass, setPass, un_pass] = Input(form, '', 'password'),
  [in_url, setUrl, un_url] = Input(form, DEFAULT_URL, 'url', 'Sm Mono'),
  un_t = $i18n((email, pass, pass_hint, verify_url) => {
    setEmail(email)
    setPass(pass, pass_hint(8))
    setUrl(verify_url)
  })
```

Tamén se pode escribir directamente nunha páxina HTML estática a seguinte estrutura para reutilizar os estilos CSS:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span>Email</span>
</label>
```

## Interfaz e parámetros

- `Input(dom, val = '', type = 'text', cls = '')`: monta `<label class="Input">` en `dom` e devolve `[ipt, set, unmount]`
- `ipt`: elemento `<input>` nativo; pódense ler ou escribir directamente `.value` ou establecer `.disabled = true`
- `set(label, hint?)`: actualiza no sitio o texto da etiqueta flotante; se se pasa `hint`, actualiza tamén o indicador secundario ao obter foco (se non se pasa ou é baleiro, mantén automaticamente `' '` para activar o cambio de estado en CSS)
- `unmount()`: desmonta o nodo e limpa os recursos

## Clases de estilo e descripción dos estados

- `.Input`: caixa de entrada flotante con efecto vidro líquido e unha altura predeterminada de `52px`; admite a localización lóxica RTL e un resplandor de foco ao pasar o rato
- `.Input.Sm`: versión compacta con `42px` de altura e cantos arredondados de `10px`, axeitada para barras de ferramentas e filas combinadas de formularios
- `.Input.Mono`: cambia o contido introducido á fonte monoespaciada `--font-mono`, mentres a etiqueta mantén a fonte sans serif habitual
- `.Input.Err`: estado de validación errónea; a borda, o resplandor de foco, o cursor e a etiqueta flotante cambian uniformemente a un vermello de advertencia
- `input:disabled`: presenta automaticamente un fondo gris semitransparente e un cursor desactivado para indicar o estado de inhabilitación
