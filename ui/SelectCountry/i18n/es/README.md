# Cuadro de selección de países o regiones con búsqueda

Despliega la lista para seleccionar directamente, o introduce el nombre en el idioma actual, el nombre en inglés, el código de región de dos dígitos o el prefijo telefónico para filtrar. Usa las teclas de dirección y Enter para confirmar, y Esc para cancelar. El campo de entrada muestra el nombre localizado, mientras que el callback devuelve un código de región estable de dos dígitos.

```js
const country = SelectCountry(form)
```

```js
const country = SelectCountry(form, onChange, 'CA')
country.setVal('JP')
```

- `SelectCountry(dom, onChange?, value?)` infiere por defecto la región inicial según el idioma de la interfaz actual. Al cambiar de idioma, se conservan las opciones y el término de búsqueda que se está introduciendo.
- `input` es un campo de entrada nativo. `getVal()` devuelve el código de región confirmado. `isEditing()` indica si se está realizando una búsqueda.
- `setVal(code, notify = false)` actualiza la selección; por defecto no activa el callback. `unmount()` limpia el nodo, los listeners y la suscripción al idioma.
- El selector reutiliza la interacción por teclado y la barra de desplazamiento virtual de [SelectSearch](https://webc.site/zh/ui/SelectSearch). Comparte los datos de [country](https://webc.site/zh/ui/country) con [InputPhone](https://webc.site/zh/ui/InputPhone). Cada región se muestra solo una vez; las regiones que comparten el mismo prefijo telefónico pueden seleccionarse por separado.
