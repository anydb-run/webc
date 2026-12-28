# የስም ማሳየት የሚችል የመግቢያ ሳህን

`webc add InputPassword`ን ያስፈጽሙ። ኮምፖነንቱ [Input](https://webc.site/zh/ui/Input) የሚያቀርበውን የሚንሳፈፍ መለያ እና የቤፒ ማእቀሪያ ዳግም ይጠቀማል። በቀኝ በኩል ያለውን የዓይን ምልክት ጠቅተው ማሳየትንና ማደበቅን ያቀይሩ፤ የመግቢያው እሴትና የከርሰር ስፍራ ይጠበቃሉ።

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('አዲስ ስም', 'እባክዎ አዲስ ስም ያስገቡ')
```

- `InputPassword(dom, value?, cls?)` በነባሪ ስሙን ይደበቃል፣ የመነሻ እሴቱም ባዶ ነው። `cls` እንደ `Sm`፣ `Err` እና ሌሎች [Input ስልቶች](https://webc.site/zh/ui/Input)ን ይደግፋል።
- ለመግባት በነባሪ `current-password` ይጠቀማል። ለመመዝገብ ወይም ስምን ለመለወጥ `input.autocomplete`ን `new-password` አድርጉ።
- `init(label, hint?)` መለያውንና የማተኮር ማሳሰቢያውን በአንድ ጊዜ ያዘምናል፤ ማሳሰቢያው ከተዘረጋ የቀድሞውን ማሳሰቢያ ያጸዳል። በ `$i18n` ኮልባክ ውስጥ መጠቀም ይቻላል። የማየት ቁልፉ የስክሪን ረዳት ጽሑፍ በኮምፖነንቱ ራሱ ይዘመናል።
- `input.disabled = true` ሲወሰን የማየት ቁልፉን ይደበቃል። `unmount()`ን በመጠቀም ስሙን ያጸዱ፣ ኖዱንና ማዳመጫዎቹንም ያስወግዱ።
