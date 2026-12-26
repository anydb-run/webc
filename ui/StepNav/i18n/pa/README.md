# ਇੱਕੋ ਕੰਟੇਨਰ ਵਿੱਚ ਅੱਗੇ ਵਧਣਾ ਅਤੇ ਵਾਪਸ ਜਾਣਾ

ਹਰ ਵਾਰ ਅਗਲਾ ਪੰਨਾ ਖੋਲ੍ਹਣ 'ਤੇ ਪਹਿਲਾਂ ਪਿਛਲੇ ਪੰਨੇ ਦੇ ਨੋਡ ਅਤੇ ਲਿਸਨਰ ਸਾਫ਼ ਕਰੋ। ਵਾਪਸ ਜਾਂਦੇ ਸਮੇਂ ਨਿਰਧਾਰਤ ਫੰਕਸ਼ਨ ਕਾਲ ਕਰਕੇ ਪੰਨਾ ਦੁਬਾਰਾ ਬਣਾਓ; ਪਾਸਵਰਡ, ਪੁਸ਼ਟੀਕਰਨ ਕੋਡ ਆਦਿ ਫਾਰਮ ਸਮੱਗਰੀ ਨੂੰ ਕੈਸ਼ ਨਾ ਕਰੋ।

```js
const nav = StepNav(dom),
  show = (index) => {
    const body = $div(),
      [header, un_li] = nav.open(body, index ? () => show(0) : undefined),
      { init } = header()
    init(index ? 'ਵੇਰਵਾ' : 'ਸੂਚੀ', 'ਸੂਚੀ ਵੱਲ ਵਾਪਸ')
    if (!index) {
      const button = $btn('Btn')
      $txt(button, 'ਵੇਰਵਾ ਦੇਖੋ')
      $add(body, button)
      un_li.push($on(button, 'tap', () => show(1)))
    }
  }

show(0)
```

- `nav.open(body, onBack?)` ਨਵਾਂ ਪੰਨਾ ਮਾਊਂਟ ਕਰਦਾ ਹੈ ਅਤੇ `[header, un_li]` ਵਾਪਸ ਕਰਦਾ ਹੈ। ਇਸ ਪੰਨੇ ਦਾ ਸਾਫ਼-ਥਾਫ਼ ਫੰਕਸ਼ਨ `un_li` ਵਿੱਚ ਸ਼ਾਮਲ ਕਰੋ।
- ਸਿਰਲੇਖ ਦੀ ਲੋੜ ਹੋਵੇ ਤਾਂ ਇੱਕ ਵਾਰ `header()` ਕਾਲ ਕਰੋ। `init(title, backLabel)` ਨਾਲ ਲਿਖਤ ਅੱਪਡੇਟ ਕਰੋ, ਜਾਂ ਟੈਗ ਬਾਰ ਨੂੰ `head` ਵਿੱਚ ਰੱਖੋ। `setBack(fn)` ਕਾਲ ਕਰਕੇ ਵਾਪਸੀ ਕਾਰਵਾਈ ਬਦਲੋ; `undefined` ਪਾਸ ਕਰਨ ਨਾਲ ਵਾਪਸੀ ਬਟਨ ਲੁਕ ਜਾਂਦਾ ਹੈ।
- `nav.back()` ਦਾ ਕਾਰਜ ਵਾਪਸੀ ਬਟਨ 'ਤੇ ਕਲਿੱਕ ਕਰਨ ਦੇ ਬਰਾਬਰ ਹੈ। ਕੰਟੇਨਰ ਛੱਡਣ 'ਤੇ `nav.unmount()` ਕਾਲ ਕਰੋ।
