# Caixa de entrada de número de móbil para buscar códigos de área por país ou rexión

Emprega [SelectSearch](https://webc.site/zh/ui/SelectSearch) para filtrar por código de área, nome da rexión no idioma actual, nome en inglés ou código de rexión de dous díxitos. Selecciona coas teclas de arriba e abaixo, confirma con Enter e cancela con Esc. Tamén podes pegar na caixa de número de móbil un número completo que comece por +.

```js
const phone = InputPhone(form)
phone.init('Número de móbil')
phone.setName('checkout')
```

```js
const { input, init, number, selection, unmount } = InputPhone(
  form, '+14165550123', 'CA+1'
)
init('Número de móbil', '4165550123')
input.required = true
// Send number() when the form is submitted.
```

- O terceiro parámetro de `InputPhone(dom, value = '', selected = '')` especifica a rexión e o código de área. O valor inicial pode ser un número local ou un número completo que comece por +; os números completos divídense segundo o código de área máis longo.
- `init(label, hint?)` actualiza no lugar a etiqueta e a axuda do número de móbil. Ao cambiar o idioma da interface, o nome da rexión actualízase mediante `Intl.DisplayNames` do navegador.
- `input` é a caixa de entrada do número local. Ao cambiar o código de área tamén se desencadea o evento `input` desta caixa.
- `number()` devolve unha cadea de caracteres co número incluíndo o signo máis e o código de área, sen espazos, parénteses nin guións, pero conservando os ceros iniciais. Devolve unha cadea baleira se o código de área non é válido, o número local está baleiro, hai caracteres non dixitais ou o total supera os 15 díxitos. As regras dos números de cada rexión deben validalas as partes implicadas no negocio.
- `selection()` devolve un identificador de opción formado polo código de rexión e o código de área, por exemplo `CA+1`. Ao volver montar o compoñente, se se pasa este valor, permítese distinguir entre rexións que comparten o mesmo código de área.
- `preference()` devolve o identificador da rexión seleccionada; cando se fai unha inferencia automática, devolve unha cadea baleira. Ao volver montar o compoñente, se se pasa este valor, pódese conservar o comportamento de coincidencia automática.
- `unmount()` pecha o menú despregable, desvincula o almacenamento e elimina os nós, as escutas e as subscricións de idioma.

## Código de área predeterminado e memoria local

Cando non se especifiquen un número nin unha rexión iniciais, léense primeiro os rexistros co mesmo nome. Se non hai rexistros, emprégase o `LANG` do idioma actual de [$i18n](https://webc.site/zh/ui/$i18n) e infírese a rexión máis habitual mediante [country](https://webc.site/zh/ui/country). Por exemplo, `zh` selecciona +86, `zh-TW` selecciona +886 e `ja` selecciona +81. Se a rexión non aparece na lista de mensaxes de texto, emprégase +86. Só as caixas de entrada baleiras e sen editar seguen o cambio de idioma para actualizar o código de área predeterminado.

Por defecto, non se le nin se escribe no almacenamento local. Despois de chamar a `setName('checkout')`, o `name` da caixa de entrada pasa a ser `checkout` e, mediante [storeBind](https://webc.site/zh/ui/storeBind), rexístranse en `webc:phone:checkout` a rexión, o código de área e o número local introducidos recentemente. As instancias co mesmo nome sincronízanse entre a mesma páxina e as pestañas da mesma orixe. Os campos independentes, como destinatarios e contactos, deben empregar nomes diferentes.

Limpar o número conserva o código de área. Chamar a `setName('')` detén a sincronización e conserva o valor actual e os rexistros existentes. Os números gardanse en texto claro no navegador, polo que se debe activar con cautela en dispositivos compartidos.

## Orixe dos códigos de área

Os códigos de área están organizados segundo os [códigos internacionais de chamadas de Alibaba Cloud](https://help.aliyun.com/zh/sms/product-overview/dialing-codes) e completáronse co [código de área +599 das Antillas Neerlandesas](https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-OB.1190-2020-OAS-PDF-E.pdf#page=26) a partir da [lista de destinos de mensaxes de texto](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland). A lista gardase localmente; o alcance real de envío depende dos servizos de mensaxes de texto activados.
