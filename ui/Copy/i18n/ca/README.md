# Componente de botó d'icó per copiar amb un sol clic (amb avís en burbuixa i reinici automàtic)

Control compacte d'icó per copiar; en passar-hi el cursor o fer-hi clic, mostra l'estat mitjançant una burbuixa emergent i es reinicia automàticament al cap de dos segons.

## Exemple d’ús

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Descripció dels paràmetres

- `dom`: node de destinació on es muntarà el component
- `textGet()`：funció que llegeix el text a copiar en cada clic, ha de retornar una cadena de caràcters
- Valor retornat: funció de neteja `unmount()` que elimina els esdeveniments, el temporitzador i la subscripció a l'idioma
