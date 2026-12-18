# Contenedor de visualització de codi amb fons clar i copiat amb un sol clic

Blocs de codi i caixes de comandament d'una sola línia amb lleuger degradat i aspecte de vidre, amb botó d'icòna `Copy` integrat per copiar.

## Exemple d'ús

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Paràmetres i valors de retorn

- `dom`: node amfitrió on muntar
- `text`：Cadena de codi inicial, que posteriorment s'actualitza in situ mitjançant `setText(text)`
- `lang`: identificador d'idioma opcional
- `inline`: activa el mode compacte de comandament d'una sola línia; per defecte, `false`
- Retorna `[setText, unmount]`: funció per actualitzar el contingut i funció de neteja per desmuntar
