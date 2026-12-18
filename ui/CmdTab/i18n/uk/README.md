# Панель перемикання команд із кількох джерел

Панель відображення складених команд, що поєднує `Tab`, `Select`, `Code` та `store`. Підтримує вбудовані в назви вкладок спадні списки, синхронне оновлення виводу команд і збереження локальних уподобань.

## Приклад використання

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'Онлайн',
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      'Локально',
      [
        ['bun', 'bun'],
        ['npx', 'npx']
      ],
      (pm) => (pm === 'bun' ? 'bun x' : pm) + ' @webc.site/cli add Box',
      'sh',
      'pm_key'
    ]
  ],
  'online',
  'tab_key'
)
```

## Параметри та повернені значення

- `dom`: вузол-контейнер для кріплення
- `tab_li`: список кортежів вкладок `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`, де `opt_li` — список кортежів `[[value, label, meta?], ...]`
- `active_val`: ключове значення вкладки, активної за замовчуванням
- `store_key`: необов'язковий ключ для збереження обраної вкладки
- Повертає `[setLabels, refresh, unmount]`: функції для динамічного оновлення назв вкладок, примусового оновлення вмісту команд та очищення під час вилучення
