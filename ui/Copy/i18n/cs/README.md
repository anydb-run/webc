# Komponenta tlačítka pro kopírování jedním kliknutím (s indikací úspěšného stavu a automatickým resetem)

Platformově nezávislý ovládací prvek pro kopírování, fungující na webu i v Lynxu prostřednictvím stejné sady funkcionálních primitiv.

## Příklad použití

```js
import Copy from './Copy/_.js'

const unmount = Copy(container, () => 'https://webc.site')
```

## Popis parametrů

- `dom`：Cílový uzel pro připojení
- `textGet`：Funkce `() => string` pro načtení textu ke kopírování při kliknutí
- Návratová hodnota：`unmount()` – čistící funkce pro odhlášení událostí a jazykových odběrů
