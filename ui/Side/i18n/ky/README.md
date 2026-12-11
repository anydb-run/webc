# Side каптал тартма панели

Шыны сыяктуу көрүнүштөгү, сыртына сүрүлүп чыга турган каптал тартма компонент; ичинде `ui/Scroll` виртуалдык скроллу, маска аркылуу жабуу, Esc туткачасы жана мобилдик түзмөктөрдө сүрүп жабуу иш-аракети бар.

## Колдонуу

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Тартманын мазмуну'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Параметрлер

- `dom`: тартма түйүнү жайгаштырыла турган ата контейнер
- `side`: сүрүлүп чыгуу багыты, `'left'` (дефолттуу), `'right'`, `'top'`, `'bottom'` болушу мүмкүн
- `render(body, close)`: мазмунду ойнотуу үчүн колбелги; тазалоо функциясын кайтара алат
- `onClose`: жабылганда иштетилүүчү колбелги

`{ open, close, toggle, isOpen, body, sync, unmount }` объектисин кайтарат.
