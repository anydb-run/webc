# Caixa de seleção de países ou regiões pesquisável

Expanda a lista para selecionar diretamente, ou digite o nome no idioma atual, o nome em inglês, o código regional de dois dígitos ou o código de discagem para filtrar. Use as setas e Enter para confirmar, Esc para cancelar. O campo de entrada exibe o nome localizado e o callback retorna o código regional estável de dois dígitos.

```js
const country = SelectCountry(form)
```

```js
const country = SelectCountry(form, onChange, 'CA')
country.setVal('JP')
```

- `SelectCountry(dom, onChange?, value?)` infere a região inicial com base no idioma da interface atual por padrão. Ao alternar o idioma, as opções e o termo de pesquisa em edição são preservados.
- `input` é um campo de entrada nativo. `getVal()` retorna o código regional confirmado. `isEditing()` indica se está em busca.
- `setVal(code, notify = false)` atualiza a seleção e não aciona o callback por padrão. `unmount()` limpa o nó, os listeners e a assinatura de idioma.
- O seletor reutiliza a interação de teclado e a barra de rolagem virtual do [SelectSearch](https://webc.site/zh/ui/SelectSearch). Compartilha os dados de [country](https://webc.site/zh/ui/country) com o [InputPhone](https://webc.site/zh/ui/InputPhone). Cada região é exibida apenas uma vez; regiões que compartilham o mesmo código de discagem podem ser selecionadas individualmente.
