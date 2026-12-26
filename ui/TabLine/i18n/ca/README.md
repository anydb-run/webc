# Barra d'etiquetes amb guionets curts

Executeu `webc add TabLine`. És adequada per alternar entre diverses vistes dins de la mateixa àrea, com ara «Lectura recent» i «Els meus preferits». L'etiqueta activa es marca amb text fosc i un guionet curt. Si necessiteu un panell de contingut propi o voleu desar la selecció, podeu utilitzar [Tab](https://webc.site/zh/ui/Tab).

```js
import TabLine from './ui/TabLine/_.js'

const [init, setVal, unmount] = TabLine(host, ['recent', 'saved'], 'recent', showList)
init('Registre de lectura', ['Lectura recent', 'Els meus preferits'])
```

- `TabLine(dom, value_li, active_val, onChange)` munta les etiquetes en ordre; els valors poden ser nombres o cadenes. La pàgina s'encarrega de renderitzar el contingut inicial.
- `init(title, label_li)` estableix d'una sola vegada el nom d'accessibilitat de la barra d'etiquetes i el text de cada opció. Si torneu a cridar-la en canviar d'idioma, es conserven l'opció seleccionada i el focus.
- Feu clic o premeu les tecles de direcció esquerra i dreta per canviar d'etiqueta; `Home` i `End` us porten a la primera i a l'última opció. Quan canvia el valor seleccionat, es crida `onChange(value, keyboard)`; no cal retornar cap valor. `keyboard` indica que el canvi s'ha fet mitjançant les tecles de direcció o les de desplaçament inicial i final, cosa que resulta útil per restaurar el focus després de reconstruir un formulari.
- `setVal('saved')` canvia activament l'etiqueta; `setVal('saved', false)` només sincronitza l'estat de selecció. Quan plegueu la pàgina, cridau `unmount()`.

[Auth](https://webc.site/zh/ui/Auth) combina aquest component amb [DropChoice](https://webc.site/zh/ui/DropChoice). L'autenticació mitjançant contrasenya mòbil i missatge de text comparteixen una única etiqueta, mentre que el menú desplegable indica el mètode actual.
