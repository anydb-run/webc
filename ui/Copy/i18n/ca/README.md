# Componente de botó per copiar amb un sol clic (amb avís d’estat d’èxit i reinici automàtic)

Control de còpia multiplataforma que s’executa tant a la web com a Lynx mitjançant el mateix conjunt de primitives funcionals.

## Exemple d’ús

```js
import Copy from './Copy/_.js'

const unmount = Copy(container, () => 'https://webc.site')
```

## Descripció dels paràmetres

- `dom`: node de destinació on es muntarà el component
- `textGet`: funció `() => string` que llegeix el text a copiar quan es fa clic
- Valor retornat: funció `unmount()` per netejar els esdeveniments i la subscripció a l’idioma
