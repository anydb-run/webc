# පෙළ අකුරු ප්‍රමාණය ස්වයං-අභිවාදනය

Offscreen canvas මිනුම් සහ dynamic programming line breaking භාවිතයෙන්, DOM reflow ශුන්‍ය තත්‍වයකදී container පළලට වඩාත්ම සමතුලිතව සහ ආශ්‍රිතව අකුරු ප්‍රමාණය ස්වයංක්‍රීයව ගණනය කරයි.

## එකතු කිරීමේ වැදගත් කරුණු

default export `textFit(el, min_size = 16, max_size = 26, prop = '', max_lines = 4)` වේ. `[sync, stop]` ආපසු ලබා දේ. `prop` දැක්වූ විට නියමිත CSS variable එකට ලිවේ (උදා: `'--hero-size'`); ඉතිරි කළ විට `fontSize` එකට සෘජුව ලියනු ලැබේ.

component mount වූ විට ඉක්මනින් ගණනය කිරීමක් ඉවහල් කරයි. `dom/resize.js` හි `watchLayout` යොදා ගනී, එමගින් `ResizeObserver`, `document.fonts.ready` සහ `loadingdone` සමඟ එකවර නිරීක්ෂණය කරයි. පෙළ හෝ භාෂාව වෙනස් වූ පසු `sync()` ක්‍රියාත්මක කර යාවත්කාලීන කරයි. අන්තර්ගතය හිස් වූ විට හෝ container පළල `0` වූ විට යාවත්කාලීන කිරීම ඉවත් කරයි. `stop()` ක්‍රියාත්මක කිරීමෙන් නිරීක්ෂණය අවසන් කර ලිවූ inline styles හෝ විචල්‍යයන් ඉවත් කරයි.

pure algorithm entry `ui/textFit/fit.js` DOM dependency නොමැත; test හෝ build stage හි වෙනම import කර reuse කළ හැක.

## භාවිතා උදාහරණ

```js
const [sync, stop] = textFit(brief_el, 16, 26, '--hero-size')
// අන්තර්ගතය වෙනස් වූ පසු අතින් trigger කිරීම
sync()
// unmount විට cleanup කිරීම
stop()
```

## පරාමිති සහ ආපසු ලැබෙන අග

- `el`: අකුරු ප්‍රමාණය ස්වයං-අභිවාදනය අවශ්‍ය text element
- `min_size = 16`: අඩුම අකුරු ප්‍රමාණය (px)
- `max_size = 26`: උපරිම අකුරු ප්‍රමාණය (px)
- `prop = ''`: නියමිත CSS variable නම; හිස් නම් `el.style.fontSize` එකට ලිවේ
- `max_lines = 4`: ඉවසිලිහිමි උපරිම පේළි ගණන
- `[sync, stop]` ආපසු ලැබේ: අතින් recalculate කාර්මිකය සහ idempotent cleanup කාර්මිකය
