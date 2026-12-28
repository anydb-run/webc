# මරුපාතය පෙන්විය හැකි ඉන්පුට් කොටස

`webc add InputPassword` ක්‍රියාත්මක කරන්න. සංරචකය [Input](https://webc.site/zh/ui/Input) හි පාවෙන ලේබලය සහ මුල් ඉන්පුට් කොටස යළි භාවිතා කරයි. දකුණු පැත්තේ ඇස් සංකේතය ක්ලික් කර පෙන්වීම සහ සඟවීම මාරු කරයි; ඉන්පුට් අගය සහ කර්සරයේ ස්ථානය තබා ගනී.

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('නව මරුපාතය', 'කරුණාකර නව මරුපාතය ඇතුළත් කරන්න')
```

- `InputPassword(dom, value?, cls?)` ඩිෆෝල්ට් ලෙස මරුපාතය සඟවන අතර, ආරම්භක අගය හිස් වේ. `cls` අගය `Sm`, `Err` වැනි [Input ශෛලීන්](https://webc.site/zh/ui/Input) භාරගනී.
- පිවිසීමේදී ඩිෆෝල්ට් ලෙස `current-password` භාවිත වේ. ලියාපදිංචිය හෝ මරුපාතය නැවත සකස් කිරීමේදී `input.autocomplete` අගය `new-password` ලෙස සකසන්න.
- `init(label, hint?)` මඟින් ලේබලය සහ ෆෝකස් උපදෙස එකවර යාවත්කාලීන කරයි; උපදෙස උපේක්ෂා කළ විට පෙර උපදෙස මකා දමයි. `$i18n` ක්‍රියාත්මක කරු තුළින් ක්‍රියාත්මක කළ හැක. පෙන්වීමේ බොත්තමේ තිර-පෘෂ්ටකරණ පාඨය සංරචකය විසින් ස්වයංක්‍රීයව යාවත්කාලීන වේ.
- `input.disabled = true` ලෙස සකසන විට පෙන්වීමේ බොත්තම සඟවයි. `unmount()` ක්‍රියාත්මක කිරීමෙන් මරුපාතය හිස් කර, නෝඩ් සහ අනුගාමික ඉවත් කරයි.
