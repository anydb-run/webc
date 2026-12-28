# Barra de pestañas con subliñas curtas

Executa `webc add TabLine`. É axeitada para alternar entre varias vistas na mesma zona, por exemplo «Lecturas recentes» e «Os meus favoritos». A pestaña activa indícase con texto escuro e unha subliña curta. Se precisas un panel de contido propio ou gardar a selección, podes usar [Tab](https://webc.site/zh/ui/Tab).

```js
import TabLine from './ui/TabLine/_.js'

const [init, setVal, unmount] = TabLine(host, ['recent', 'saved'], 'recent', showList)
init('Historial de lectura', ['Lecturas recentes', 'Os meus favoritos'])
```

- `TabLine(dom, value_li, active_val, onChange)` engancha as pestañas por orde; os valores poden ser números ou cadeas de caracteres. A páxina debe renderizar por si mesma o contido inicial.
- `init(title, label_li)` establece dunha soa vez o nome accesible da barra de pestañas e o texto de cada elemento. Se se volve chamar ao cambiar de idioma, mantense a selección e o foco.
- Fai clic ou usa as teclas de dirección esquerda e dereita para cambiar de pestaña; `Home` e `End` levan á primeira e á última. Cando cambia o valor seleccionado, chámase a `onChange(value, keyboard)`, sen necesidade de devolver ningún valor. `keyboard` indica que o cambio se fixo mediante as teclas de dirección ou as de inicio e fin, o que resulta útil para restaurar o foco tras reconstruír un formulario.
- `setVal('saved')` realiza o cambio de forma activa; `setVal('saved', false)` só sincroniza o estado da selección. Ao abandonar a páxina, chama a `unmount()`.

[Auth](https://webc.site/zh/ui/Auth) combina este compoñente con [DropChoice](https://webc.site/zh/ui/DropChoice). O inicio de sesión mediante contrasinal móbil e SMS comparte unha única pestaña, mentres que o menú despregable indica o método actualmente empregado.
