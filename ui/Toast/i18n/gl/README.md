# Barra lixeira de mensaxes apilable (admite estados normal e de erro)

Amóstrase de forma apilada na esquina superior dereita da pantalla barras flotantes de mensaxe que se poden pechar manualmente ou que desaparecen automaticamente; compatible con Web e Lynx.

## Exemplo de uso

```js
import { toast, toastErr } from './Toast/_.js'

toast('Modificacións gardadas', 3)
toastErr('Fallo na solicitude de rede')
```

## Parámetros e exportacións

- `toast(msg_or_render, timeout_s = 5, dom, cls)`: amosa a barra de mensaxe e devolve a función `close()` para pechara; cando `timeout_s = 0`, non se pecha automaticamente
- `toastErr(msg_or_render, timeout_s = 5, dom)`: amosa unha barra de mensaxe de erro con estilo vermello
- A exportación por defecto é a mesma que a de `toast`
