# Klavye giriş durumu tespiti ve erişilebilirlik tetikleyicisi

Düzenlenebilir giriş öğelerinin tespiti ile Enter / Space klavye etkinleştirme bağlamaları sağlar; özel düğmeler ve genel kısayollar için kullanılır.

## Kullanım örnekleri

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Dışa aktarılan arayüzler

- `isEditable(el)`：Bir düğümün `INPUT`, `TEXTAREA`, `SELECT` veya düzenlenebilir bir alan olup olmadığını belirler
- `onKeyTap(el, fn)`：Yerel olmayan düğme düğümlerine `Enter` ve `Space` tuşu tetikleyicilerini bağlar ve ayrılma işlevini döndürür
