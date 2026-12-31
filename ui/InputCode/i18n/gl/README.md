# Introdución do código de verificación e conta atrás para reenvío

Executa `webc add InputCode`. Un compoñente engade dous campos de entrada, un para a conta e outro para o código de verificación, e permite configurar dúas liñas de texto dunha soa vez.

```js
const [[email, code], init, unmount] = InputCode(form, sendCode)
init('Correo electrónico', 'Código de verificación', 'Introduce o código de verificación do correo')
code.required = true
```

- `InputCode(dom, sendCode, type = 'email')` usa por defecto o correo electrónico e a conta é obrigatoria. Se o formato é incorrecto, amósase un aviso debaixo do campo da conta e detense o envío. Para un formulario de SMS, pásase `'tel'` e despois chámase a `init('Número de teléfono', 'Código de verificación', 'Introduce o código de verificación do SMS')`.
- `init(account_label, code_label, hint?)` actualiza no mesmo lugar as dúas etiquetas e o aviso do código de verificación. Se se omite o aviso, elimínase o anterior. Ao cambiar de idioma, consérvanse o valor introducido, o foco e a conta atrás.
- `sendCode(account, signal)` recibe unha cadea de correo electrónico ou número de teléfono sen espazos ao principio ou ao final, xunto cun `AbortSignal`. Pode devolver directamente os segundos de espera ou un `Promise<number>`. A demostración devolve por defecto `60`, é dicir, permite reenviar o código despois de 60 segundos. Nunha integración real, debe usarse o número de segundos devolto polo servidor.
- Só se inicia a conta atrás cando o valor é un número positivo. Devolver `0` indica que non se enviou; se se lanza un erro, o botón amosa unha mensaxe para reintentar. Mentres se envía, o botón mostra a animación [Load](https://webc.site/zh/ui/Load); unha vez enviado correctamente, amosa «Enviado» e un [conta atrás circular](https://webc.site/zh/ui/Countdown). Ao pasar o cursor por riba, tocar levemente ou focar co teclado, pódese ver a mensaxe de reenvío. Non se pode volver enviar mentres o envío ou a conta atrás estean en curso. Ao desmontar o compoñente, cancela a solicitude de envío.
- Tras un envío correcto, o foco pasa ao campo de entrada do código de verificación. `code.value` é unha cadea e conserva os ceros iniciais. Ao cambiar de conta ou tras un envío correcto, limpáanse tanto o código de verificación anterior como o aviso de erro correspondente. Ao volver á conta orixinal, restablécese o tempo restante.
- `unmount()` desmonta as dúas liñas, cancela a solicitude e limpa o código de verificación, o temporizador e os escoitadores.

## O formulario xa dispón dun campo de entrada para a conta

Neste exemplo, `initSender` é a función `init` exportada por este compoñente.

```js
const mount = initSender(sendCode),
  [code, init, unmount] = mount(form, account)
init('Código de verificación', 'Introduce o código de verificación do correo')
```

`account` é un campo de entrada nativo xa existente, xestionado polo formulario. Ao reutilizar o mesmo `mount`, pódese conservar a conta atrás entre formularios. Para o inicio de sesión por SMS, o rexistro e a redefinición da contrasinal, créase un emisor distinto para cada caso, con temporizadores independentes.

Cando se combine con [InputPhone](https://webc.site/zh/ui/InputPhone), úsase `mount(form, phone.input, phone.number)`. O terceiro parámetro, opcional, é unha función que obtén a cadea da conta; tanto o envío como a comprobación dos cambios de conta e a conta atrás empregan o número completo devolto por esa función.
