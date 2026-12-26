# Captcha de Voo Nebuloso

Observe a animação laranja no cartão de fundo branco e arraste o caça abaixo para mirar no disco voador com o mesmo padrão. Mantenha pressionado para atirar. Acertar continuamente o mesmo disco voador por 300 milissegundos desconta uma barra de vida. Ao soltar, afastar o cursor ou mudar de alvo, a parte não descontada da barra de vida é restaurada. Na segunda descontação de vida, o disco voador troca de posição com um dos outros quatro discos, escolhido aleatoriamente. Siga a borda iluminada para mirar novamente no padrão original; ao descontar quatro barras, ele será destruído. Cada partida dura 25 segundos. A barra de contagem regressiva muda de verde para amarelo e, nos últimos 5 segundos, fica vermelha e pisca levemente. Se o alvo errado for destruído, a verificação falhar ou o tempo se esgotar, o cartão de fundo branco exibirá "Verificação não aprovada". Clique em "Clique aqui para jogar novamente" para gerar uma nova questão.

- Em telas de toque, é possível mirar e atirar simultaneamente com dois dedos. Na versão para desktop, arraste o caça com o mouse e pressione F ou o botão de tiro para disparar.
- Se a obtenção da questão, a decodificação do padrão ou o envio demorarem mais de 8 segundos, a operação atual será interrompida. Clique em "Tentar novamente" para gerar uma nova questão. Operações já enviadas não serão reenviadas automaticamente.
- Ao perder o foco, a amostragem e a renderização são interrompidas. Enquanto a janela aguarda ativação, um botão de início é exibido; ao recuperar o foco, a operação continua automaticamente. A contagem regressiva prossegue; se o tempo já tiver se esgotado, ao retornar à página, a tela permanece na página de "Tentar novamente".
- A seta laranja aponta para o padrão SVG bidimensional. O padrão de partículas tridimensional dentro do disco voador começa a girar em torno do eixo vertical a partir de um ângulo aleatório, completando uma volta inteira em loop. O jogo é renderizado por meio do [Captcha3d](../Captcha3d); ao mudar de idioma, a questão atual, a posição de mira e o progresso são mantidos.

## Integração

```js
const [mount, open] = init(load, submit)
const unmount = mount(dom, onDone)
const passed = await open(signal)
```

- `load(signal)` retorna `[id, hint, field]`. O ID da questão tem 16 bytes, o padrão é um SVG Blob e os dados do jogo são um Uint8Array.
- `submit(id, commands, trace, signal)` retorna `[PASS]` ou `[RETRY]`. Respostas de falha não incluem uma nova questão. Em caso de exceção de rede, o erro é lançado diretamente.
- `commands` envia um byte a cada 50 ms. A trajetória é `[tipo de entrada, duração em ms, pontos de amostragem]`, em que cada ponto inclui o tempo decorrido desde o envio, as coordenadas x e y relativas à tela e um marcador de quebra. O ponteiro de toda a página é registrado apenas durante a atividade da questão, com um máximo de 63 pontos. Se nenhum evento de movimento for recebido, a lista de pontos fica vazia.
- Chame `unmount()` para limpar os ouvintes, as animações, a URL do padrão e as requisições pendentes. Fechar o pop-up retorna false; ao aprovar, retorna true.

A demonstração local chama o Wasm em um Worker, ideal para experimentar as interações. Para validação no servidor, use [Captcha.api](../Captcha.api).
