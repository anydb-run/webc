# @webc.site/lynx

React-ஐப் பயன்படுத்தாத [Lynx](https://lynxjs.org/)-இன் அடிப்படை Element PAPI பொதிமுறை மற்றும் இரு-தாரை பல-மொழி இணைப்பு நூலகம்.

[@webc.site/web](https://www.npmjs.com/package/@webc.site/web) உடன் ஒத்த பெயரிடலைக் கொண்ட நோடு மூலப்பொருள்களை வழங்கி, அதே கூறுக் குறியீட்டைக் கட்டமைப்பு இயக்க அடுக்கு இல்லாமலேயே நேரடியாக `main.lynx.bundle` ஆகக் குறியாக்க அனுமதிக்கிறது.

## பயன்பாடு

விளக்கக்காட்சி [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js) இலிருந்து பெறப்பட்டது:

```js
import {
  $add,
  $b,
  $cls,
  $div,
  $on,
  $txt,
  eventDispatch
} from '@webc.site/lynx'
import { pageInit, renderFlagSet } from '@webc.site/lynx/page.js'

// பல-தள எண்ணிக்கைக் காட்சியை Lynx பக்கத்தின் மூல நோட்டில் இணைக்கவும்
const mount = (page) => {
  let count = 0
  const box = $div('Counter'),
    btn = $b('Btn'),
    label = $div('Label')

  $txt(btn, 'Add')
  $txt(label, 'Count: 0')
  $add(box, btn, label)
  $add(page, box)

  const unTap = $on(btn, 'tap', () => {
    ++count
    $cls(box, 'Counter Active')
    $txt(label, 'Count: ' + count)
  })

  return () => {
    unTap()
  }
}

export default mount
```

முதன்மைத் தாரையும் பின்னணித் தாரையும் தொடங்கும்போது, வரைதல் மற்றும் தேவைக்கேற்பப் பெறுதலை நிறைவு செய்ய முறையே `mtsI18nBind`, `btsI18nBind` மற்றும் `eventDispatch` ஆகியவற்றை இணைக்கலாம்:

```js
globalThis.__webcEvent = eventDispatch
```

## இடைமுகங்கள்

### நோடு மற்றும் நிகழ்வு மூலப்பொருள்கள்

இயல்புநிலை நுழைவு Web பக்கத்தின் பெயரிடலுடன் ஒத்த மூலப்பொருள் தொகுப்பை ஏற்றுமதி செய்கிறது:

- நோடு உருவாக்கம்: `$new`, `$div`, `$b`, `$span`, `$a` (`__CreateView` / `__CreateText` / `__CreateElement` ஆகியவற்றுடன் பொருந்தும்), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) மற்றும் `$root()`
- நோடு புதுப்பிப்பு: `$txt(el, text)` (உள்ளூரில் `WeakMap` மூலம் `__CreateText` மற்றும் `__CreateRawText` ஆகியவற்றைப் பராமரித்து, மைக்ரோடாஸ்க் மறுபுதுப்பிப்பில் ஒருங்கிணைக்கிறது), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- நிகழ்வு முறைமை: `$on(el, evt, fn)` டோக்கன் மற்றும் பின்னூட்டத் தொகுப்பை அடிப்படையாகக் கொண்டு `__AddEvent`-ஐப் பல வழிகளில் பயன்படுத்துகிறது (`click`-ஐ `tap` ஆகப் பொருத்துகிறது); `eventDispatch(token, evt_data)` உலகளாவிய நுழைவுப்புள்ளியிலிருந்து பதிவுசெய்யப்பட்ட பின்னூட்டங்களை முன்னிறுத்துகிறது
- இடம்பிடிப்பு இணக்கத்தன்மை: `$esc()` ஒன்றும் செயல்படாத துணைப்படுத்தல் செயல்பாட்டைத் திருப்பித் தருவதால், பயன்பாட்டுக் குறியீடு நிபந்தனையின்றி இதை அழைக்கலாம்

### பக்க வாழ்க்கைச் சுழற்சியும் மறுபுதுப்பிப்பும்

`@webc.site/lynx/page.js` இலிருந்து இறக்குமதி செய்யவும்:

- `pageInit(page)`: பக்கத்தின் மூல நோடு `PAGE` மற்றும் `__GetElementUniqueID` அடையாளத்தைப் பதிவு செய்கிறது
- `renderFlagSet(flag)`: முதல்-ஃபிரேம் ஒருங்கிணைந்த வரைதல் கட்டத்தில் உள்ளதா என்பதைக் குறிக்கிறது; இந்தக் காலத்தில் கூடுதல் மைக்ரோடாஸ்க் மறுபுதுப்பிப்புகள் வரிசைப்படுத்தப்பட மாட்டா
- `flushSchedule()` / `flushNow()`: மைக்ரோடாஸ்க் மூலம் பல DOM மூலப்பொருள் மாற்றங்களை ஒருங்கிணைத்து, ஒரே முறையில் `__FlushElementTree`-ஐ அழைக்கிறது

### இரு-தாரை மொழிப்பொடி இணைப்பு

`@webc.site/lynx/bridge.js` இலிருந்து இறக்குமதி செய்யவும் (மாறிலிப் பெயர்கள் `MSG_I18N_LOAD`, `MSG_I18N_DATA` ஆகியவை `const.js` இல் வரையறுக்கப்பட்டுள்ளன):

- `mtsI18nBind(onMessage, i18nApply)`: முதன்மைத் தாரையில் `webc:i18n:data`-ஐக் கண்காணித்து, மொழிப்பொடி பெறப்பட்டதும் அதை இயக்கக் கால நினைவகத்தில் எழுதி, பக்க மறுபுதுப்பிப்பைத் தூண்டுகிறது
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: பின்னணித் தாரையில் `webc:i18n:load`-ஐக் கண்காணித்து, `lang_map` படி தொடர்புடைய மொழியின் சுருக்கமான JSON பொடியைக் கோரி, அதை முதன்மைத் தாரைக்குத் திருப்பி அனுப்புகிறது

### clipWrite

`@webc.site/lynx/clip.js` இலிருந்து இறக்குமதி செய்து, `globalThis.NativeModules?.bridge?.send('clipboard:write', text)` மூலம் தாய் சூழலின் கிளிப்போர்டில் உள்ளடக்கத்தை எழுதலாம்.

### scrollBind

`@webc.site/lynx/scroll.js` இலிருந்து இறக்குமதி செய்யவும்:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: `scroll-view`-இன் சுழல் திசையை அமைத்து, அமைப்பு சுழல்பட்டியை மறைக்கிறது; `scroll` மற்றும் `contentsizechanged` நிகழ்வுகளைக் கண்காணித்து, சுழல்பட்டையின் நிலை மற்றும் வெளிப்படைத்தன்மையை ஒருங்கிணைக்கிறது; `[sync, unmount]`-ஐத் திருப்பித் தருகிறது.
