# Entrada de código de verificación y cuenta regresiva para reenvío

Ejecute `webc add InputCode`. Un solo componente monta dos campos de entrada —cuenta y código de verificación— y configura ambas filas de texto de una sola vez.

```js
const [[email, code], init, unmount] = InputCode(form, sendCode)
init('Correo electrónico', 'Código de verificación', 'Introduzca el código de verificación del correo')
code.required = true
```

- `InputCode(dom, sendCode, type = 'email')` usa correo electrónico por defecto; la cuenta es obligatoria. Si el formato es incorrecto, se muestra un mensaje debajo del campo de cuenta y se detiene el envío. Para formularios de SMS, pase `'tel'` y luego llame a `init('Número de móvil', 'Código de verificación', 'Introduzca el código de verificación del SMS')`.
- `init(account_label, code_label, hint?)` actualiza in situ las dos filas de etiquetas y el mensaje del código de verificación. Si se omite el mensaje, se limpia el anterior. Al cambiar de idioma se conservan los valores introducidos, el foco y la cuenta regresiva.
- `sendCode(account, signal)` recibe una cadena de correo electrónico o número de móvil con los espacios iniciales y finales eliminados, junto con un `AbortSignal`. Puede devolver directamente el número de segundos de espera o una `Promise<number>`. En la demo se devuelve `60` por defecto, lo que permite reenviar transcurridos 60 segundos. En la integración real se toma como referencia el número de segundos devuelto por el servidor.
- Solo un valor positivo inicia la cuenta regresiva. Devolver `0` indica que no se envió; si se produce un error, el botón muestra un mensaje de reintento. Durante el envío, el botón muestra la animación [Load](https://webc.site/zh/ui/Load); tras un envío exitoso, se muestra «Enviado» y la [cuenta regresiva circular](https://webc.site/zh/ui/Countdown). Al pasar el cursor, tocar o enfocar con el teclado se puede ver el mensaje de reenvío. No se puede reenviar durante el envío ni la cuenta regresiva. Desmontar el componente interrumpe la solicitud de envío.
- Tras un envío exitoso, el foco se desplaza al campo de código de verificación. `code.value` es una cadena que conserva los ceros iniciales. Al cambiar de cuenta o tras un envío exitoso, el código anterior y el mensaje de error asociado se limpian juntos. Al volver a la cuenta original se restaura el tiempo restante.
- `unmount()` desmonta las dos filas, cancela la solicitud y limpia el código de verificación, el temporizador y los oyentes.

## El formulario ya tiene un campo de cuenta

En el ejemplo, `initSender` es el `init` exportado por este componente.

```js
const mount = initSender(sendCode),
  [code, init, unmount] = mount(form, account)
init('Código de verificación', 'Introduzca el código de verificación del correo')
```

`account` es un campo de entrada nativo ya existente, gestionado por el formulario. Reutilizar el mismo `mount` permite conservar la cuenta regresiva entre formularios. El inicio de sesión por SMS, el registro y la recuperación de contraseña crean emisores independientes, cada uno con su propio temporizador.

Al combinar [InputPhone](https://webc.site/zh/ui/InputPhone), use `mount(form, phone.input, phone.number)`. El tercer argumento, opcional, es una función que lee la cadena de cuenta; el envío, la detección de cambios de cuenta y la cuenta regresiva utilizan el número completo que devuelve.
