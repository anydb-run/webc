---
publish: false
---

# Interface binária do captcha de voo

Execute `bun run captcha` no diretório raiz do WebC para iniciar o serviço local do Bun. A demonstração e o servidor compartilham a mesma Wasm.

```js
const [mount, open] = captcha('/captcha')
const drop = mount(dom, onDone)
```

- A obtenção do problema envia um POST para `/captcha`. A resposta contém, em sequência, um identificador de 16 bytes, o comprimento do SVG em 2 bytes, o SVG e 4333 bytes de dados do jogo. Os dados do jogo são compostos por uma semente de movimento de 8 bytes, a orientação inicial em 5 bytes e 4320 bytes de dados intercalados de partículas. Cada disco voador possui 288 partículas, cada uma representada por três bytes que codificam a posição tridimensional e o brilho. O servidor reexecuta a navegação, a sequência de acertos e o salto com base na semente armazenada no bilhete; o cliente não precisa enviar eventos de posição ou teleporte.
- A verificação envia para `/captcha/verify` o identificador do problema, um operando de 2 bytes, um descritor de trajetória de 4 bytes, as operações por quadro e a trajetória. São fixados 20 passos por segundo, no máximo 500 passos e 63 pontos de trajetória. O cabeçalho de 22 bytes somado às operações e à trajetória totaliza no máximo 837 bytes. O cliente envia um corpo de requisição binário não compresso, que deve conter `Content-Length`. O bit mais significativo de cada operação indica disparo; os 7 bits restantes indicam a posição do deslizador.
- Inteiros multibyte usam ordem little-endian; o tipo de mensagem é `application/octet-stream`. Quando o gzip é suportado, a resposta é comprimida. A verificação aprovada retorna 204; a reprovada, 422. Nenhum dos dois traz corpo de resposta. O cliente só reobtem o problema após clicar em tentar novamente. Cada bilhete é verificado apenas uma vez.
- O serviço Bun define `maxRequestBodySize` como 837. A rota de verificação rejeita requisições sem comprimento (411), requisições excedentes (413) e requisições com codificação de conteúdo (415). O Wasm verifica o número de passos, a duração e o comprimento total antes da reprodução.
- O servidor lê `{ id, commands, trace, passed }` por meio do callback opcional `onTrace`. A demonstração armazena os tickets na memória do processo, sem integração com sessões de negócio.
