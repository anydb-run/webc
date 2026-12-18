# ටැබ් මාරු කිරීමේ සංරචකය (නොබිඳෙන ඉරිකෝණ සහ ස්ථායීකරණය සහාය දෙන)

බහු-ප්ලේට්ෆෝම් ලේබල් බාර් සංරචකයක්; සුඛේත නැව්ගත ස්විච් කිරීම, අභිරුචිකරණය කළ ලේබල් රෙන්ඩරින් සහ අන්තර්ගත පැනල සහිත සුමට අක්කොන්ස් ටැබ් දර්ශනය සඳහා සහාය දක්වයි.

## භාවිත උදාහරණ

```js
const [setVal, setLabels, unmount] = Tab(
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
- `item_li`: ලේබල් වින්යාස ඇරේ එක `[[val, label, renderPanel?, labelRender?], ...]`, `label` ස්ථිර පෙළක් (string) වන අතර, `labelRender(btn)` බොත්තමක් ඇතුළත අභිරුචිකරණය කළ අන්තර්ගතය සවි කිරීමට භාවිත වේ
- `active_val`：මුල් තෝරාගත් අයිතමයේ අගය
- `onChange(val)`：තෝරාගත් අයිතමය වෙනස් වූ විට කැඳවන ප්‍රතිචාර ශ්‍රිතය
- `store_key`：විකල්ප `localStorage` ස්ථිරගත කිරීමේ යතුරු නාමය
- `[setVal, setLabels, unmount]` ආපසු ලබා දෙයි: සක්‍රිය ස්විච් ශ්‍රිතය, ස්ථානය අනුව ලේබල් පෙළ යාවත්කාලීන කිරීමේ ශ්‍රිතය `setLabels([label, ...])` සහ පිරිසිදු කිරීමේ ශ්‍රිතය
