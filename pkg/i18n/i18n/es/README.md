# @webc.site/i18n

Gestor de estado y cargador bajo demanda multilingüe y ligero, compatible con la web y [Lynx](https://lynxjs.org/).

Comparte un bus de estado en tiempo real a través de `globalThis[Symbol.for('webc:i18n')]`, garantizando que múltiples componentes importados en línea o instancias cargadas de forma mixta sincronicen en tiempo real el cambio de idioma en la pestaña actual. Además, puede sincronizarse con otras pestañas del mismo origen mediante `BroadcastChannel`.

## Uso

Ejemplo extraído de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/i18n/examples/basic.js):

```js
import {
  LANG,
  i18nReg,
  i18nReset,
  langConf,
  langSet,
  onLang
} from '@webc.site/i18n'

const PACKS = {
    zh: [['Bienvenido a', ['Hola, ', 0]]],
    en: [['Welcome', ['Hello, ', 0]]]
  },
  tick = () => new Promise((done) => setTimeout(done, 0))

// Configura los idiomas compatibles, el idioma inicial y el cargador asíncrono de paquetes de idioma
langConf({
  lang_li: ['zh', 'en'],
  lang: 'zh',
  prod_load: async (code) => PACKS[code]
})

const unWatch = onLang((code) => console.log('lang:', code)),
  unComp = i18nReg(0, ([title, greet]) => {
    console.log(LANG, '->', title, '|', greet('WebC'))
  })

await tick()
// Tras cambiar de idioma, descarga automáticamente el paquete correspondiente y vuelve a ejecutar los callbacks de los componentes activos
langSet('en')
await tick()

unComp()
unWatch()
i18nReset()
```

## API

### Variables de estado

- `LANG`: exportación de solo lectura del código del idioma actualmente activo
- `LANG_LI`: exportación de solo lectura de la lista completa de idiomas disponibles configurados

### langConf

`langConf(opts)`: inicializa o actualiza la configuración del entorno de ejecución, aceptando un objeto de configuración con los siguientes campos:

- `lang_li`: array de códigos de idiomas disponibles
- `lang`: idioma inicial forzado; si se omite, lee sucesivamente `localStorage.L`, `lang_li[0]` o, como último recurso, `'zh'`
- `from_lang`: código del idioma de origen para la degradación
- `lang_map`: objeto de mapeo que asocia cada código de idioma a la dirección del paquete de idioma de producción
- `base`: prefijo de la ruta relativa a los paquetes de producción; por defecto, `'/'`
- `dev_base`: prefijo de la ruta para descargar paquetes por componente en modo desarrollo; por defecto, `'/_i18n/'`
- `prod_load` / `dev_load`: cargadores asíncronos personalizados, adecuados para puentes entre hilos o pruebas en memoria

### langSet

`langSet(code)`: cambia el idioma actual, actualiza el almacenamiento local y lo sincroniza con otras pestañas del mismo origen mediante `BroadcastChannel('webc:lang')`; a continuación, notifica a todos los suscriptores.

### onLang

`onLang(fn)`: registra un callback global para los cambios de idioma; si `LANG` ya se ha inicializado, se ejecutará inmediatamente una vez y devolverá una función para desvincularlo.

### $i18n

Función de marcador de posición para el tiempo de compilación. Si se llama directamente en tiempo de ejecución sin haber sido transformada por [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile), lanzará una excepción.

### API de tiempo de ejecución de los artefactos compilados

Las siguientes funciones son generadas automáticamente por el plugin de compilación o por empaquetadores de componentes independientes:

- `i18nComp(meta_url, from_lang, lang_li, base_rel, apply)`: enlace autocontenido para la carga bajo demanda, orientado a componentes exportados de forma independiente y a componentes con URL en línea. Si no se llama explícitamente a `langConf`, detecta el idioma inicial consultando sucesivamente `localStorage.L`, `navigator.language` y `from_lang`; carga y almacena en caché el paquete de idioma mediante `new URL(base_rel + lang + '.js', meta_url)`
- `i18nReg(comp_id, apply)`: enlace para componentes en modo de paquete completo de producción. Tras descargar el paquete completo, llama a `apply` con `bundle_li[comp_id]`, incluyendo un número de secuencia de la solicitud para evitar sobrescrituras desordenadas en llamadas concurrentes
- `i18nDev(comp_key, apply)`: en modo desarrollo, descarga las entradas de un único componente según `comp_key` y registra un gancho para actualizar el número de versión
- `i18nDevDrop(comp_key)`: en modo desarrollo, incrementa el número de versión del componente, elimina la caché de dicho componente y vuelve a descargar inmediatamente las entradas actuales
- `devUrl(comp_key, code)`: calcula la URL de solicitud del paquete de desarrollo con el parámetro `?v=` para forzar la invalidación de la caché
- `i18nApply(code, bundle_li)`: el hilo principal de Lynx recibe los datos procedentes del fondo, los inyecta en la caché de producción y aplica el idioma
- `i18nReset()`: restablece la caché del entorno de ejecución, cierra `BroadcastChannel` y vacía las suscripciones y el estado de configuración, destinada al aislamiento en pruebas unitarias

### tplBind

Importación desde `@webc.site/i18n/tpl.js`:

- `tplBind(entry_li)`: vincula un array de fragmentos compactos de Lynx —donde los enteros ordinarios representan índices de interpolación de parámetros originales y los arrays de un solo elemento `[idx]` representan interpolaciones con escapado HTML— a una cadena o función de clausura invocable.
