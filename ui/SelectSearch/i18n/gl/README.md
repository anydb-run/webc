# Caixa de selección descendente de opción única que permite buscar por nome, código abreviado e alias

Introduza unha palabra clave para filtrar as opcións; use as teclas de dirección e Enter para confirmar, ou prema co rato ou coa pantalla táctil. Esc cancela a edición e restaura a opción orixinal. Ao saír do campo de entrada, o contido con coincidencia completa confírmase automaticamente. A capa flotante emprega [dropPanel](https://webc.site/zh/ui/dropPanel) para o posicionamento; as listas longas reutilizan a barra de desprazamento virtual de [Scroll](https://webc.site/zh/ui/Scroll) e axustan a altura segundo o contido tras aplicar o filtro.

```js
const city = SelectSearch(form)
city.init('Cidade', [['tokyo', 'Tóquio'], ['paris', 'París']])
```

```js
const airport = SelectSearch(form, onChange, form)
airport.init('Aeroporto', [
  ['pudong', 'Shangai Pudong', 'PVG', ['Shanghai', 'Pudong']],
  ['haneda', 'Tóquio Haneda', 'HND', ['Tokyo', 'Haneda']]
], 'haneda')
```

- `SelectSearch(dom, onChange?, anchor?)` anéxase dentro de `dom`. Cando o usuario confirma unha nova opción, chámase `onChange(value)`. Por defecto, a capa flotante ten a mesma anchura que o campo de entrada; tamén se pode pasar unha liña de formulario combinada como elemento de aliñamento.
- `init(label, item_li, value?)` actualiza no lugar a etiqueta e as opcións. Cada elemento é `[valor_unívoco, nome, código_abreviado?, lista_de_aliases?]`; todos os campos son cadeas de texto e a lista de aliases é un array de cadeas. O nome permite coincidencias parciais; o código abreviado e os alias permiten coincidencias por prefixo. Se se establece un código abreviado, tras a selección móstrase ese código e o nome aparece flotando por riba.
- Se se omite `value`, consérvase a selección actual; se é inválido, selecciónase o primeiro elemento. Unha lista baleira desactiva o campo de entrada. Ao actualizar a lista, consérvase a palabra clave que se estea introducindo.
- `input` é o campo de entrada nativo. `getVal()` devolve o valor confirmado; cando a lista está baleira, devolve unha cadea baleira. `isEditing()` indica se hai actualmente unha entrada non confirmada.
- `setVal(value, notify = false)` establece a opción; por defecto, non activa a función de devolución de chamada. Os valores inexistentes ignóranse.
- `unmount()` pecha a capa flotante e limpa os nodos, os escoitadores e as subscricións de idioma.
