# ਬਹੁ-ਸਰੋਤ ਕਮਾਂਡ ਸਵਿੱਚ ਪੈਨਲ

`Tab`, `Select`, `Code` ਅਤੇ `store` ਨੂੰ ਮਿਲਾ ਕੇ ਬਣਿਆ ਕੰਪਾਊਂਡ ਕਮਾਂਡ ਪ੍ਰਦਰਸ਼ਨ ਪੈਨਲ, ਜਿਸ ਵਿੱਚ ਟੈਬ ਸਿਰਲੇਖਾਂ ਵਿੱਚ ਡਰਾਪ-ਡਾਊਨ ਵਿਕਲਪ ਨੈਸਟ ਕੀਤੇ ਜਾਂਦੇ ਹਨ, ਕਮਾਂਡ ਆਉਟਪੁੱਟ ਨਾਲ ਰੀਅਲ-ਟਾਈਮ ਲਿੰਕੇਜ, ਅਤੇ ਸਥਾਨਕ ਤਰਜੀਹਾਂ ਦਾ ਸਥਾਈ ਸੰਭਾਲਨ ਸਮਰਥਿਤ ਹੈ।

## ਵਰਤੋਂ ਦੀ ਉਦਾਹਰਨ

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'ਆਨਲਾਈਨ',
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      'ਸਥਾਨਕ',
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

## ਪੈਰਾਮੀਟਰ ਅਤੇ ਵਾਪਸੀ ਮੁੱਲ

- `dom`：ਮਾਊਂਟ ਹੋਸਟ ਨੋਡ
- `tab_li`：ਟੈਬ ਟੁਪਲ ਸੂਚੀ `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`，ਜਿੱਥੇ `opt_li` `[[value, label, meta?], ...]` ਟੁਪਲ ਸੂਚੀ ਹੈ
- `active_val`：ਡਿਫਾਲਟ ਸਰਗਰਮ ਟੈਬ ਕੀ-ਮੁੱਲ
- `store_key`：ਵਿਕਲਪਿਕ ਟੈਬ-ਚੋਣ ਸਥਾਈ ਕੀ-ਨਾਮ
- ਵਾਪਸ ਕਰਦਾ ਹੈ `[setLabels, refresh, unmount]`：ਟੈਬ ਸਿਰਲੇਖ ਗਤੀਸ਼ੀਲ ਤੌਰ 'ਤੇ ਅੱਪਡੇਟ ਕਰਨ, ਕਮਾਂਡ ਸਮੱਗਰੀ ਜ਼ਬਰਦਸਤੀ ਰਿਫ੍ਰੈਸ਼ ਕਰਨ ਅਤੇ ਅਨਮਾਊਂਟ ਕਲੀਨਅੱਪ ਫੰਕਸ਼ਨ
