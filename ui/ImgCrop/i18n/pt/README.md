# Selecione a área de recorte na imagem original

Clique na miniatura acima para testar o recorte em cinco proporções diferentes da imagem original. Ao alternar entre os exemplos, a caixa de seleção retorna ao centro da imagem. O ícone de upload abaixo permite selecionar uma imagem local.

A imagem original preenche a largura da área de recorte proporcionalmente. Quando a altura da imagem ultrapassar 40% da altura da janela, é possível rolar para visualizá-la; em dispositivos móveis, deslize para cima ou para baixo a partir de fora da caixa de seleção. Os botões de pré-visualização e upload permanecem sempre abaixo da área de recorte.

Arraste a caixa de seleção para ajustar a posição ou arraste qualquer um dos cantos, ou use dois dedos para ajustar o tamanho. Clique fora da caixa para movê-la para o local clicado. Abaixo, é exibida em tempo real uma pré-visualização de avatar circular; ao exportar, os quatro cantos do quadrado são mantidos.

## Tamanho mínimo de recorte

O quarto parâmetro de `ImgCrop(dom, url, onReady?, min_size?)` define o comprimento mínimo de um lado da caixa de recorte na imagem original, em pixels; deve ser um número inteiro positivo. O padrão é calculado com base em um avatar de 128px exibido em tela de 2x, resultando em um lado mínimo de 256 pixels. O mesmo padrão é aplicado a todos os dispositivos e o valor informado é aplicado diretamente.

Por exemplo, `ImgCrop(dom, url, undefined, 320)` exige que a caixa de seleção tenha pelo menos 320 × 320 pixels. Se qualquer lado da imagem original for menor que 320 pixels, a interface solicitará que uma nova imagem seja selecionada. Para garantir que a imagem exportada de 512 × 512 não amplie a imagem original, informe `512`.

## Salvar imagem

O botão de salvamento está localizado no formulário externo. Quando o usuário clica em Salvar, a função de chamada recupera o resultado do recorte por meio de `file()`.

Após focar na imagem original, use as teclas de seta para mover a caixa de seleção; mantenha Shift pressionado para fazer ajustes de um pixel por vez. Use a tecla de mais para ampliar a caixa e a de menos para diminuí-la.

```js
const { stage, canvas, file, unmount } = ImgCrop(dom, url, (ready) => {
  save.disabled = !ready
})

const submit = async () => {
  const image = await file()
  if (image) return upload(image)
}
```

- `url` pode ser o endereço do avatar atual ou um endereço temporário de um arquivo local. Imagens de domínios diferentes exigem que o serviço de imagens permita que a página atual as leia por meio de CORS. Clique no ícone de upload à direita da pré-visualização para selecionar novamente uma imagem nos formatos JPG, PNG ou WebP.
- `onReady(ready)` é opcional. Passe `false` quando o carregamento ou a troca de imagem começar. Durante a decodificação da imagem, é exibido [Load](https://webc.site/zh/ui/Load); somente quando as dimensões forem válidas e a pré-visualização for renderizada, `true` é passado.
- `stage` exibe a imagem original e a caixa de seleção e recebe o foco do teclado. `canvas` exibe a pré-visualização do recorte.
- `file()` retorna assincronamente um arquivo PNG de 512 × 512. Se a imagem ainda não estiver pronta, retorna `null`. O componente é responsável apenas pelo recorte; o upload é tratado pela função de chamada.
- `unmount()` remove o componente e libera os endereços temporários gerados internamente durante a troca de imagem. Os endereços temporários passados devem ser liberados pela função de chamada após a desmontagem.
