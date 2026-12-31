# @webc.site/3d

Ferramenta de linha de comando com compressor WGSL, loader Rspack e benchmark de validação WebGPU para ativos WebC 3D. Zero dependências em runtime; sem decodificação no navegador.

A pré-visualização de componentes e a compilação do site compartilham a mesma lógica de compressão de shaders. O ponto de entrada da pré-visualização é gerado em memória, sem escrever scripts temporários. O script utiliza o compressor por meio da exportação padrão `import pack from '@webc.site/3d'`.

## Instalação e compressão automática

Instale como dependência de desenvolvimento opcional:

```sh
bun i -D @webc.site/3d
```

Após instalar `@webc.site/3d` no projeto, o `@webc.site/rsbuild` usará automaticamente o `@webc.site/3d/loader.js` para comprimir todos os arquivos `*.wgsl.js` em builds de produção; sites sem esse pacote instalado não são afetados.

## Linha de comando

- `webc-3d mesh <diretório de ativos...>`: verifica os índices gerados, as fronteiras de segmentação e a compatibilidade com o Safari, sem necessidade de abrir um navegador
- `webc-3d pack <shader.wgsl.js> [-o <out>]`: comprime o shader e exibe o tamanho raw / gzip / Brotli e a taxa de compressão
- `webc-3d check <shader.wgsl.js...>`: usa `--browser chrome|webkit|safari|both|all` para selecionar o navegador (padrão `chrome`; `both` equivale a `chrome` headless + `webkit` off-screen), compila simultaneamente as versões expandida e minificada e sai com status não nulo em caso de erros ou avisos
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]`: lê o `bench.js` no diretório de ativos e mede o volume de shaders, o tempo de inicialização, de CPU e de WebGPU
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]`: exporta screenshots de cada fase conforme o `bench.js`; com `--diff`, exibe estatísticas de erro de pixels
- `webc-3d preview <assetDir> [-p 3200]`: inicia um serviço de preview em tempo real com alternância de fundo claro/escuro e exibição de FPS
- `webc-3d audit <target>`: verifica um diretório de build ou uma URL; por padrão, usa `chrome` headless; com `--browser webkit`, executa WebKit off-screen no macOS; com `--browser both`, executa os dois motores em modo headless; `--paths` especifica as páginas, `--viewports` especifica os viewports e `--wait` especifica os milissegundos de espera após a prontidão; a página inicial com título 3D verifica o contraste dos glifos após a conclusão do contorno (no modo URL, não é possível capturar erros iniciais de carregamento)
- Valida diretamente o componente, pulando a construção do site e a auditoria de páginas. Para visualizar a animação isoladamente, execute `webc-3d preview ui/Captcha3d` e clique na tela para reproduzir. O `bench.js` do componente pode especificar a altura via `cssHeight`, gerar bytes de exemplo no Bun por meio de `fixture()`, e o `poseMake(data)` no navegador recebe esse exemplo.
- `webc-3d verify <diretório de build> <diretórios de assets...> -o <diretório de saída>`: verifica malhas, shaders, benchmarks, keyframes e a página real antes da entrega; reutiliza uma única janela de navegador headless ou automação Safari na mesma rodada, liberando-a ao final, em caso de erro ou ao receber sinal de interrupção; por padrão, usa o modo headless dual-engine `both` (`chrome` + `webkit` off-screen), abrindo uma janela real do Safari apenas quando `--browser safari` ou `all` é especificado explicitamente; suporta `WEBC_SAFARI_DRIVER=mcp` para invocar o driver MCP do sistema e `WEBC_SAFARI_DRIVER=tp` para validar isoladamente a versão técnica prévia, retornando status não nulo em caso de falha
- O código-fonte do driver off-screen `webkit` está em `native/webkit/`; na primeira execução, compila automaticamente com `zig cc` (com fallback para `/usr/bin/clang`) e faz cache em `.cache/webkit-runner`
- Quando a automação do Safari não está autorizada, a ferramenta tenta apenas uma autorização não interativa; em caso de permissão insuficiente ou solicitação de senha, retorna um erro diretamente

## Restrições de shaders

- Use apenas identificadores em inglês, constantes decimais de ponto flutuante e comentários de linha; comentários de bloco farão a compressão falhar
- Preserve os nomes de entrada (`vertex`, `fragment`, `flatVertex`, `flatFragment`, `compute`), os nomes de propriedades e os componentes de vetores
- Após modificar as regras de compressão, use `webc-3d check` e `webc-3d shot --diff` para validar a equivalência de compilação e de imagem
