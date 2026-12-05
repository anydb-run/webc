# ටැබ් පිටු මාරු කිරීමේ සංරචකය（විකල්ප පැනල සහ ප්‍රාදේශීය ස්ථිරගත කිරීම සඳහා සහාය）

බහු-වේදිකා ටැබ් පටි සංරචකයකි; නැව්ගත ටැබ් මාරු කිරීම සහ අන්තර්ගත පැනල සහිත ටැබ් දර්ශන දෙකම සඳහා සහාය දක්වයි.

## භාවිත උදාහරණ

```js
import Tab from './Tab/_.js'
import { $txt } from '@webc.site/web'

const [setVal, unmount] = Tab(
  container,
  [
    ['bun', 'bun', (panel) => $txt(panel, 'bun x @webc.site/cli add Copy')],
    ['npx', 'npx', (panel) => $txt(panel, 'npx @webc.site/cli add Copy')]
  ],
  'bun',
  (val) => console.log('tab:', val),
  'my_pm_tab'
)
```

## පරාමිති සහ ආපසු ලබා දෙන අගයන්

- `dom`：මුල් ස්ථාපන නෝඩය
- `item_li`：ටැබ් වින්‍යාස පෙළ `[[val, label, renderPanel?], ...]`, මෙහි `label` යනු වෙළක් හෝ ශ්‍රිතයකි
- `active_val`：මුල් තෝරාගත් අයිතමයේ අගය
- `onChange(val)`：තෝරාගත් අයිතමය වෙනස් වූ විට කැඳවන ප්‍රතිචාර ශ්‍රිතය
- `store_key`：විකල්ප `localStorage` ස්ථිරගත කිරීමේ යතුරු නාමය
- ආපසු ලබා දෙන්නේ `[setVal, unmount]`：ස්වයංක්‍රීය මාරු ශ්‍රිතය සහ පිරිසිදු කිරීමේ ශ්‍රිතය
