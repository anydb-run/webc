# Botón circular de retorno con efecto de vidro esmerilado

Botón circular de retorno con efecto de vidro esmerilado, coas mesmas especificacións que os botóns de ferramentas globais, compatible con redireccións mediante ligazóns e callbacks personalizados para o clic.

## Puntos clave da integración

Só é necesario pasar `Back(dom, href)` no caso de enlaces. Ao integrar rutas, pasa tamén `onTap(event)`; o compoñente impedirá a navegación predeterminada do enlace e o callback determinará o destino. Para botóns puros, emprega unha dirección baleira. Ao retirar a navegación, chama á función de desmontaxe que se devolve.

## Exemplo de uso

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Parámetros e valores de retorno

- `dom`: nodo hóspede no que se monta
- `href`: enderezo da ligazón de redirección, por defecto `'/'`; se se pasa unha cadea baleira, móstrase como botón clickable
- `onTap(e)`: callback opcional para o clic
- Valor de retorno: `unmount()`, función de limpeza que elimina o nodo e libera as subscricións de eventos e de idioma
