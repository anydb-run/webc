# @webc.site/web

உலாவி இயல்புநிலை DOM மிகச்சிறிய செயல்பாட்டுத் துளியியல் நூலகம், கற்பனை DOM மற்றும் இயக்கநேர வார்ப்புரு விளக்குகைச் செலவு இல்லை.

எல்லா இடைமுகங்களும் [Lynx](https://lynxjs.org/) உருவாக்க முறையில் [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) மூலம் சமமான [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) nodal துளியியல்களுக்குத் தானாக இணைக்கப்படுகின்றன.

## பயன்பாடு

[basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js) இலிருந்த் விளக்கம்:

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// கிளிக்-காப்பி செயல்பாடு கொண்ட நிலைப் பட்டியலை மவுண்ட் செய்து unmount செயல்பாட்டைத் திருப்பித் தருகிறது
const mount = (dom) => {
  const root = $div('Copy'),
    btn = $b('Btn'),
    status = $div('Status')

  $txt(btn, 'Copy URL')
  $txt(status, 'Idle')
  $attr(btn, 'role', 'button')
  $style(root, { display: 'flex', gap: '8px' })
  $add(root, btn, status)
  $add(dom, root)

  const unTap = $on(btn, 'tap', async () => {
    await clipWrite(TEXT)
    $cls(root, 'Copy Done')
    $txt(status, 'Copied')
  })

  return () => {
    unTap()
    root.parentNode?.removeChild(root)
  }
}

export default mount
```

## இடைமுகம்

### Nodal உருவாக்கம்

பின்வரும் செயல்பாடுகள் தொடர்புடைய உச்சி மூலகங்களை உருவாக்குகின்றன; தூயமற்ற `cls` பதிலளிக்கும் போது `className` ஐ அமைக்கிறது:

- `$new(tag, cls)`: எந்த விதமான உச்சி பெயராலும் மூலகத்தை உருவாக்குகிறது
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)`: மிகவும் பயன்படுத்தப்படும் கருத்துரையுள்ள nodal-களை உருவாக்குகிறது
- `$scroll(cls)`: ஸ்க்ரோல் கனபெய்னர் மூலகத்தை உருவாக்குகிறது
- `$root()`: `document.body` ஐத் திருப்பித் தருகிறது

### Nodal செயல்பாடுகள்

- `$txt(el, text)`: `textContent` ஐ அமைக்கிறது; `null` அல்லது `undefined` பதிலளிக்கும் போது வெற்று சரத்தை அமைக்கிறது
- `$cls(el, cls)`: மூலகத்தின் `className` ஐ மேலெழுதுகிறது
- `$attr(el, key, val)`: பண்பு மதிப்பை எழுதுகிறது; `val` `true` ஆக இருக்கும் போது வெற்று பண்பை எழுதுகிறது, `false`, `null` அல்லது `undefined` ஆக இருக்கும் போது பண்பை நீக்குகிறது
- `$style(el, style_obj)`: இன்லைன் ஸ்டைல் சரம் அல்லது நேரடியான ஸ்டைல் ஆக்கட்டத்தை இணைப்பதை ஆதரிக்கிறது
- `$add(parent, ...child_li)`: முடிவில் குழந்தை nodal-களைத் தொகுப்பாகச் சேர்க்கிறது
- `$ins(parent, child, ref)`: `ref` nodal முன் குழந்தை nodal ஐ إدراجகிறது (`ref` தவிர்க்கப்பட்டால் முடிவில் சேர்க்கப்படும்)
- `$rm(parent, child)`: தந்தை nodal லிருந்து குறிப்பிட்ட குழந்தை nodal ஐ நீக்குகிறது

### நிகழ்வு கவனிப்பாளர்கள்

- `$on(el, evt, fn)`: நிகழ்வு கவனிப்பாளரை இணைத்து unbind செயல்பாட்டைத் திருப்பித் தருகிறது; முடிசந்தித்த ஒற்றுமையை நிறைவேற்ற, நிகழ்வுப் பெயர் `tap` தானாக உலாவி `click` ஆக இணைக்கப்படுகிறது
- `$esc(fn)`: `document.body` இல் `keyup` `Escape` கிண்டலைக் கவனித்து; தற்போதைய குவியம் `INPUT` அல்லது `TEXTAREA` இல் இருந்தால் முதலில் blur செயல்படுத்துகிறது, இல்லையாவிட்டால் `fn()` ஐத் தூண்டுகிறது, மேலும் unbind செயல்பாட்டைத் திருப்பித் தருகிறது

### css மற்றும் cssLoad

`@webc.site/web/css.js` இலிருந்து இறக்குமதி செய்யப்படுகிறது; தனித்த பாக்கிங் மற்றும் ஆன்லைன் URL இறக்குமதி கூறுகளுக்கான தானியங்கி மவுண்ட் டீ-டூப்லிகேஷன் ஸ்டைல்களுக்காக:

- `css(txt, root = document)`: உரை உள்ளடக்கத்தைப் பொறுத்து `root` ஐ டீ-டூப்லிகேட் செய்கிறது; முன்னுரிமையாக `CSSStyleSheet` மற்றும் `adoptedStyleSheets` மூலம் இன்ஜெக்ட் செய்கிறது, ஆதரவு இல்லையின் `<style>` nodal-ல் எழுதுகிறது
- `cssLoad(url, doc = document)`: நோர்மலைசட் URL ஐப் பொறுத்து டீ-டூப்லிகேட் செய்கிறது; `document.head` க்கு `<link rel="stylesheet">` ஐச் சேர்க்கிறது

### clipWrite

`@webc.site/web/clip.js` இலிருந்து இறக்குமதி செய்யப்படுகிறது; உலாவி `navigator.clipboard.writeText(text)` ஐ அழைத்து உரையை எழுதுகிறது.

### scrollBind

`@webc.site/web/scroll.js` இலிருந்து இறக்குமதி செய்யப்படுகிறது:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: `view` மற்றும் `inner` மீது hover-drag கற்பனை ஸ்க்ரோல்பார் `bar` / ஸ்லைடர் `si` ஐ இணைக்கிறது; `ResizeObserver` மற்றும் மைக்ரோ-டாஸ்க்கள் மூலம் அளவுகளைத் தானாக இணக்கப்படுத்துகிறது; `[sync, unmount]` கட்டுப்பாடு பரிமாணத்தைத் திருப்பித் தருகிறது.
