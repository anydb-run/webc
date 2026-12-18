# Carregue o dicionário sob demanda e atualize o componente no local ao alternar o idioma

O componente assina o texto por meio de `$i18n`. Vários componentes compartilham o idioma atual, e as abas da mesma origem são sincronizadas via `BroadcastChannel`. Ao precisar de um botão de seleção de idioma, use-o em conjunto com [I18n](../../../I18n/i18n/zh/README.md).

## Alternar idioma

Os sites WebC e as visualizações independentes são inicializados automaticamente. Ao montar uma aplicação por conta própria, defina a lista de idiomas e o idioma de origem antes de montar o componente. Se o terceiro parâmetro for omitido, `init` detecta automaticamente o idioma inicial.

```js
const lang_li = ['zh', 'en']
const unLang = init(lang_li, 'zh')
const un = onLang((lang) => {
  document.documentElement.lang = lang
})
setLang('en')
```

- Ao sair da aplicação, chame primeiro `un()` para cancelar a própria assinatura e, em seguida, chame `unLang()` para fechar o canal entre abas, limpar o cache e interromper a vinculação do dicionário. Após uma nova inicialização, a função de limpeza antiga não fecha a nova instância.
- `init(lang_li, source, initial?)`: define a lista de idiomas disponíveis e o idioma de origem; se `initial` for omitido, o idioma é detectado automaticamente. Retorna uma função de limpeza. Uma chamada sem parâmetros interrompe a escuta, fecha o canal e limpa o cache.
- `LANG` e `LANG_LI` representam, respectivamente, o idioma atual e a lista de idiomas disponíveis.
- `langDetect(lang_li, source, candidate?)` tenta, em sequência, corresponder ao idioma especificado, ao armazenamento local e às preferências do navegador, recorrendo finalmente ao idioma de origem ou ao primeiro item da lista.
- `onLang(fn)` chama `fn` imediatamente quando já houver um idioma disponível. Ao desinstalar, chame a função `un()` retornada.
- `setLang(code)` atualiza o idioma atual e notifica os assinantes. Definir o mesmo idioma repetidamente não aciona uma atualização.

## Texto do componente

```js
const un = $i18n((copy, failed) => {
  $txt(tip, has_error ? failed : copy)
})
```

`$i18n` precisa ser processado pelo compilador WebC. Os parâmetros do callback correspondem às chaves de `_.nt` no idioma de origem do componente. Ao desinstalar, chame `un()`. Em tempo de execução, ignore as requisições antigas retornadas antes da troca de idioma ou após a desinstalação. Se a requisição atual falhar, o texto já exibido é mantido, o erro é enviado para o console e o cache da falha é limpo. Na próxima vez que o idioma for carregado, a requisição pode ser feita novamente. Componentes instalados diretamente ou importados via CDN já foram compilados.

## Métodos de carregamento

- Para todo o site, use `setPacks(prefix, hash_li)`, onde `hash_li` segue a mesma ordem da lista de idiomas. `setProdLoad(load)` registra um carregador personalizado; `load(code)` retorna uma Promise que se resolve em uma matriz bidimensional organizada por número de componente, com os verbetes de cada componente dispostos na ordem de compilação. Registrar novamente limpa todo o cache de pacotes de idioma do site.
- `langWait(code)` pré-carrega o pacote de idioma de todo o site. Ele lê o cache com base no resultado da correspondência do idioma e lança um erro se o carregamento falhar. No modo de desenvolvimento, importe `devWait(comp_key, code)` de `$i18n/dev.js` para pré-carregar o dicionário de um único componente.
- `i18nReg(comp_id, apply)` assina o dicionário de todo o site; `i18nComp(meta_url, source, lang_li, base_rel, apply)` assina o dicionário de um componente independente; `i18nDemo(source, lang_li, prefix, hash_li, apply)` assina o dicionário de uma demonstração online. Os três retornam uma função de limpeza, e `apply` recebe a matriz ou o objeto de verbetes correspondente ao componente.
- `@webc.site/ui/$i18n/dev.js` também exporta `i18nDev(key, apply)`, `i18nDevDrop(key)`, `devWait(key, code)` e `devWatch(path, refresh = i18nDevDrop)`. `devWatch` retorna uma função de interrupção que fecha automaticamente o fluxo de eventos quando a página fica oculta. O código-fonte dos componentes usa uniformemente `$i18n`; o compilador de desenvolvimento seleciona automaticamente a entrada de desenvolvimento, enquanto as versões baixadas e as via CDN não incluem a lógica de atualização a quente.
