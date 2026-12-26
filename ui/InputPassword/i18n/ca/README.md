# Quadre de text on es pot veure la contrasenya

Executa `webc add InputPassword`. El component reutilitza l'etiqueta flotant i el camp d'entrada natius de [Input](https://webc.site/zh/ui/Input). Fes clic a la icona de l'ull de la dreta per alternar entre mostrar i amagar la contrasenya, conservant el valor introduït i la posició del cursor.

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('Nova contrasenya', 'Introdueix la nova contrasenya')
```

- `InputPassword(dom, value?, cls?)` amaga la contrasenya per defecte i té un valor inicial buit. `cls` admet estils com `Sm` i `Err` de [Input](https://webc.site/zh/ui/Input).
- L'inici de sessió utilitza per defecte `current-password`. En registrar-se o restablir la contrasenya, estableix `input.autocomplete` a `new-password`.
- `init(label, hint?)` actualitza alhora l'etiqueta i l'avís de focus; si s'omet l'avís, s'esborra el anterior. Es pot cridar des d'un callback de `$i18n`. El component actualitza automàticament el text de lectura per a lectors de pantalla del botó de visualització.
- Quan es configura `input.disabled = true`, s'amaga el botó de visualització. En cridar `unmount()`, s'esbuia la contrasenya i es retiren el node i els escoltadors.
