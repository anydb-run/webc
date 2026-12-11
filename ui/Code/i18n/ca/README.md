# Contenedor de visualització de codi amb fons clar i copiat amb un sol clic

Blocs de codi i caixes de comandament d'una sola línia amb lleuger degradat i aspecte de vidre, amb botó d'icòna `Copy` integrat per copiar.

## Exemple d'ús

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Paràmetres i valors de retorn

- `dom`: node amfitrió on muntar
- `textGet`: cadena de codi o funció de recuperació `() => string` que retorna una cadena
- `lang`: identificador d'idioma opcional
- `inline`: activa el mode compacte de comandament d'una sola línia; per defecte, `false`
- Retorna `[setText, unmount]`: funció per actualitzar el contingut i funció de neteja per desmuntar
