# Caixa de entrada de número de celular com pesquisa de código de país ou região

Use o [SelectSearch](https://webc.site/zh/ui/SelectSearch) para filtrar por código de área, nome da região no idioma atual, nome em inglês ou código de região de dois dígitos. Use as teclas para cima e para baixo para selecionar, Enter para confirmar e Esc para cancelar. Também é possível colar um número completo com o sinal de mais na caixa de número de celular.

```js
const phone = InputPhone(form)
phone.init('Número de celular')
phone.setName('checkout')
```

```js
const { input, init, number, selection, unmount } = InputPhone(
  form, '+14165550123', 'CA+1'
)
init('Número de celular', '4165550123')
input.required = true
// Send number() when the form is submitted.
```

- O terceiro parâmetro de `InputPhone(dom, value = '', selected = '')` especifica a região e o código de área. O valor inicial pode ser um número local ou um número completo que comece com +; o número completo é dividido com base no código de área mais longo.
- `init(label, hint?)` atualiza no local o rótulo e a dica do número de celular. Ao alternar o idioma da interface, o nome da região é atualizado pelo `Intl.DisplayNames` do navegador.
- `input` é a caixa de entrada do número local. A troca de código de área também aciona o evento `input` dessa caixa de entrada.
- `number()` retorna uma string de número com o sinal de mais e o código de área, removendo espaços, parênteses e hifens, mas mantendo os zeros iniciais. Retorna uma string vazia se o código de área for inválido, o número local estiver vazio, contiver caracteres não numéricos ou o total ultrapassar 15 dígitos. As regras de formatação de cada região são validadas pela parte responsável pelo negócio.
- `selection()` retorna um identificador de opção composto pelo código da região e pelo código de área, como `CA+1`. Ao remontar o componente, passe esse valor de volta para distinguir regiões que compartilham o mesmo código de área.
- `preference()` retorna o identificador da região selecionada; quando a seleção é automática, retorna uma string vazia. Ao remontar o componente, passe esse valor de volta para manter o comportamento de correspondência automática.
- `unmount()` fecha a lista suspensa, desvincula o armazenamento e remove os nós, ouvintes e assinaturas de idioma.

## Código de área padrão e memória local

Se nenhum número ou região inicial for especificado, o sistema prioriza a leitura de um registro com o mesmo nome. Caso não haja registro, utiliza o `LANG` do idioma atual do [$i18n](https://webc.site/zh/ui/$i18n) e infere a região mais comum por meio do [country](https://webc.site/zh/ui/country). Por exemplo, `zh` seleciona +86, `zh-TW` seleciona +886 e `ja` seleciona +81. Se a região não estiver na lista de SMS, é usado +86. Apenas caixas de entrada vazias e não editadas seguem a mudança de idioma para atualizar o código de área padrão.

Por padrão, o armazenamento local não é lido nem gravado. Após chamar `setName('checkout')`, o `name` da caixa de entrada passa a ser `checkout` e, por meio do [storeBind](https://webc.site/zh/ui/storeBind), a região, o código de área e o número local inseridos recentemente são registrados em `webc:phone:checkout`. Instâncias com o mesmo nome são sincronizadas entre a mesma página e abas do mesmo site. Campos independentes, como destinatário e contatos, devem usar nomes diferentes.

Limpar o número mantém o código de área. Chamar `setName('')` interrompe a sincronização, mas mantém o valor atual e os registros existentes. O número é salvo em texto simples no navegador; use essa função com cautela em dispositivos compartilhados.

## Origem dos códigos de área

Os códigos de área foram compilados com base nos [códigos de telefone internacionais da Alibaba Cloud](https://help.aliyun.com/zh/sms/product-overview/dialing-codes) e complementados com o [código +599 do Caribe Neerlandês](https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-OB.1190-2020-OAS-PDF-E.pdf#page=26) a partir da [lista de destinos de SMS](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland). A lista é salva localmente; a cobertura real de envio depende da ativação do serviço de SMS.
