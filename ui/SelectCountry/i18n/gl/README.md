# Caixa de selección de países ou rexións pesquisable

Despregue a lista para seleccionar directamente, ou introduza o nome no idioma actual, o nome en inglés, un código rexional de dúas letras ou un prefixo telefónico para filtrar. Use as teclas de dirección e Enter para confirmar, e Esc para cancelar. O campo de entrada mostra o nome localizado, mentres que a devolución de chamada retorna un código rexional estable de dúas letras.

```js
const country = SelectCountry(form)
```

```js
const country = SelectCountry(form, onChange, 'CA')
country.setVal('JP')
```

- `SelectCountry(dom, onChange?, value?)` deduce por defecto a rexión inicial segundo o idioma da interface actual. Ao cambiar de idioma, mantense a selección e o termo de busca que se estea introducindo.
- `input` é un campo de entrada nativo. `getVal()` retorna o código rexional confirmado. `isEditing()` indica se se está a realizar unha busca.
- `setVal(code, notify = false)` actualiza a selección e, por defecto, non activa a devolución de chamada. `unmount()` elimina o nodo, as escutas e a subscrición ao idioma.
- O selector reutiliza a interacción de teclado e a barra de desprazamento virtual de [SelectSearch](https://webc.site/zh/ui/SelectSearch). Comparte con [InputPhone](https://webc.site/zh/ui/InputPhone) os datos de [country](https://webc.site/zh/ui/country). Cada rexión só
