# Cuadro de entrada para números de teléfono con código de país o región buscable

Utilice [SelectSearch](https://webc.site/zh/ui/SelectSearch) para filtrar por código de área, nombre de la región en el idioma actual, nombre en inglés o código de región de dos dígitos. Seleccione con las teclas de flecha arriba/abajo, confirme con Enter y cancele con Esc. También puede pegar en el campo del número de teléfono un número completo que incluya el signo más.

```js
const phone = InputPhone(form)
phone.init('N.º de teléfono')
phone.setName('checkout')
```

```js
const { input, init, number, selection, unmount } = InputPhone(
  form, '+14165550123', 'CA+1'
)
init('N.º de teléfono', '4165550123')
input.required = true
// Send number() when the form is submitted.
```

- El tercer parámetro de `InputPhone(dom, value = '', selected = '')` especifica la región y el código de área. El valor inicial puede ser un número local o un número completo que comience con +; los números completos se dividen según el código de área más largo.
- `init(label, hint?)` actualiza en el lugar la etiqueta y la ayuda del número de teléfono. Al cambiar el idioma de la interfaz, el nombre de la región se actualiza mediante `Intl.DisplayNames` del navegador.
- `input` es el cuadro de entrada del número local. Al cambiar el código de área también se activa el evento `input` de este cuadro.
- `number()` devuelve una cadena con el signo más y el código de área, eliminando espacios, paréntesis y guiones, pero conservando los ceros iniciales. Devuelve una cadena vacía si el código de área no es válido, el número local está vacío, contiene caracteres no numéricos o el total supera los 15 dígitos. Las reglas numéricas de cada región deben ser validadas por el negocio.
- `selection()` devuelve un identificador de opción compuesto por el código de región y el código de área, por ejemplo `CA+1`. Al volver a montar el componente, al pasar este valor se pueden distinguir las regiones que comparten el mismo código de área.
- `preference()` devuelve el identificador de la región seleccionada; si se ha realizado una inferencia automática, devuelve una cadena vacía. Al volver a montar el componente, al pasar este valor se puede conservar el comportamiento de coincidencia automática.
- `unmount()` cierra el menú desplegable, desvincula el almacenamiento y elimina los nodos, los escuchadores y la suscripción al idioma.

## Código de área predeterminado y memoria local

Si no se especifican un número ni una región iniciales, se prioriza la lectura del registro con el mismo nombre. Si no existe ningún registro, se utiliza el `LANG` del idioma actual de [$i18n](https://webc.site/zh/ui/$i18n) y se infiere la región habitual mediante [country](https://webc.site/zh/ui/country). Por ejemplo, `zh` selecciona +86, `zh-TW` selecciona +886 y `ja` selecciona +81. Si la región no figura en la lista de SMS, se utiliza +86. Solo los cuadros de entrada vacíos y sin editar adoptan el código de área predeterminado al cambiar de idioma.

Por defecto, no se lee ni se escribe en el almacenamiento local. Tras llamar a `setName('checkout')`, el `name` del cuadro de entrada pasa a ser `checkout` y, mediante [storeBind](https://webc.site/zh/ui/storeBind), se registran en `webc:phone:checkout` la región, el código de área y el número local introducidos recientemente. Las instancias con el mismo nombre se sincronizan entre la misma página y las pestañas del mismo origen. Los campos independientes, como destinatario y contacto, deben utilizar nombres distintos.

Al borrar el número, se conserva el código de área. Llamar a `setName('')` detiene la sincronización y conserva el valor actual y los registros existentes. Los números se almacenan en texto plano en el navegador; en dispositivos compartidos, actívese esta función con precaución.

## Origen de los códigos de área

Los códigos de área se han recopilado a partir de los [códigos telefónicos internacionales de Alibaba Cloud](https://help.aliyun.com/zh/sms/product-overview/dialing-codes) y se han complementado con el [código +599 del Caribe neerlandés](https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-OB.1190-2020-OAS-PDF-E.pdf#page=26) según la [lista de destinos de SMS](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland). La lista se almacena localmente; el alcance real de los envíos dependerá de los servicios de SMS activados.
