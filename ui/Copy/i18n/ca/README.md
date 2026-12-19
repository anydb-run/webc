# Componente de botó d'icó per copiar amb un sol clic (amb avís en burbuixa i reinici automàtic)

En passar-hi el cursor, es mostra「Copiar」。Un cop escrit al portaretalls, es mostra「Copiat」; si el navegador rebutja l'escriptura, es mostra「Error en copiar」。L'avis es reinicia automàticament al cap de dos segons.

## Punts clau de la integració

Passa la funció que obté el text a `Copy(dom, textGet)`. Per exemple, per copiar el contingut d'un camp d'entrada, utilitza `Copy(dom, () => input.value)`; així només es llegeix el valor actual quan es fa clic. No cal tornar a muntar-lo quan el text canviï. En sortir de la pàgina, crida la funció de desmuntatge retornada.

## Exemple d’ús

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Descripció dels paràmetres

- `dom`: node de destinació on es muntarà el component
- `textGet()`：funció que llegeix el text a copiar en cada clic, ha de retornar una cadena de caràcters
- Valor retornat: funció de neteja `unmount()` que elimina els esdeveniments, el temporitzador i la subscripció a l'idioma
