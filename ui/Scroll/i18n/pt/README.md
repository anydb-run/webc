# Contêiner leve para sobreposição de barras de rolagem virtuais

Oculta as barras de rolagem nativas e desenha controles deslizantes flutuantes e arrastáveis nos eixos horizontal e vertical.

## Pontos-chave de integração

Primeiro, reserve para o host uma altura ou largura que permita rolagem e, em seguida, anexe o conteúdo filho ao `inner` retornado. Após inserir ou excluir conteúdo de forma assíncrona, ou ao alterar o estado de oculto para visível, chame `sync()` para atualizar a barra de rolagem. Ao desinstalar, primeiro limpe o conteúdo filho e, em seguida, chame `unmount()`.

## Exemplo de uso

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parâmetros e valores de retorno

- `dom`: Nó hospedeiro com altura ou largura fixa no nível externo
- `axis`: Direção da rolagem, `'v'` (vertical) ou `'h'` (horizontal)
- `cls` é uma classe de estilo adicional. Para listas verticais de altura variável, como menus suspensos, use `Scroll(container, 'v', 'Fit')` e defina `max-height` no nó raiz do componente de rolagem `.Scroll.V.Fit`. Quando o conteúdo for pequeno, a altura se ajusta a ele; ao ultrapassar o limite, um espaço é reservado automaticamente para a barra de rolagem.
- Retorna `[inner, sync, unmount]`: contêiner de conteúdo, função de recálculo de dimensões e função de destruição
- Para monitorar a rolagem, o posicionamento ou a redefinição, use a exportação nomeada `scrollView(inner)` para obter o nó de rolagem real.
