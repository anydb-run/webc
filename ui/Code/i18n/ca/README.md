# Contenedor de visualització de codi amb fons clar i copiat amb un sol clic

Blocs de codi i caixes de comandament d'una sola línia amb lleuger degradat i aspecte de vidre, amb botó d'icòna `Copy` integrat per copiar.

## Punts clau d'integració

Quan només cal mostrar un fragment de text, utilitzeu `Code(dom, text)`. L'identificador d'idioma i el mode en línia es poden ometre. Quan el comandament canviï, criqueu directament `setText(next)`; el botó de copiar llegirà el contingut actualitzat. En eliminar el bloc de codi, criqueu `unmount()` per netejar també la interacció de copiat.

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
- Quan ja hi ha un node de codi, utilitzeu l'exportació anomenada `codeCopy(root, code)` per afegir un botó de copiar al contenidor. En cridar la funció de neteja retornada, es pot eliminar el botó i conservar el codi original.
