# Sistema unificado de botões de vidro líquido

Baseado nos tokens de design `Lg`, fornece botões padrão, botões de ação principal, botões de alerta, botões de ferramenta circulares e botões de ícone inline com especificações unificadas.

## Pontos-chave de integração

No ponto de entrada do componente, importe `./ui/Btn/_.js`. O evento do botão é vinculado pelo chamador. Ao enviar a requisição, defina `button.disabled = true` e, após a conclusão, restaure conforme o estado do negócio. O botão deve permanecer desativado enquanto a contagem regressiva do código de verificação estiver em andamento. Botões com ícone precisam fornecer um rótulo legível.

## Exemplos de uso

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Descrição das classes de estilo

- `.Btn`: botão de cápsula de vidro padrão, suporta os modificadores `.Main` (azul principal), `.Err` (vermelho de alerta) e `.Pill` (pílula de vidro líquido arredondada)
- `.Btn.Add` exibe um sinal de mais antes do texto, cuja cor varia conforme a cor do texto, permanecendo visível ao passar o mouse e ao pressionar. Pode ser combinado com `.Main` e `.LgBtn`.
- `.Btn.Multiline`: textos longos são quebrados automaticamente, e o botão aumenta de altura conforme o conteúdo, sendo adequado para operações lado a lado em telas estreitas.
- `.BtnC`: botão de ferramenta flutuante circular de `44x44px`, suporta o modificador `.Sm` (botão circular compacto de `28x28px`), com espaço reservado de ícone `.Ico` incorporado
- `.BtnP`：compartilha com `.BtnC` o mesmo conjunto de botões em pílula de texto sobre uma base de cápsula de vidro（`44px` de altura, largura adaptável），`.A` indica o item atual（sombra côncava）
- `.BtnIco`: botão de ícone inline de `32x32px` (proteção automática contra compressão)
