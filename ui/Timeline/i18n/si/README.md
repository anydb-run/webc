# වසර අනුව කාණ්ඩගත කළ දින කාඩ්පත් කාලරේඛා නැවිගේෂන්

බ්ලොග් ලිපි ලැයිස්තු සහ සංස්කරණ ලොග් සඳහා වසර අනුව කණ්ඩායම් කළ දින කාඩ්පත් ලැයිස්තුවක්; මේස්‌ටොප් පරිගණකවලදී ඉහළින්ම සවිවන පැති තීරුවක්, තීන් ඉතරයේදී (`<= 860px`) පිටුවේ පුළුල්කමට සරිලන සාමාන්‍ය ලැයිස්තුවක් බවට පරිවර්තනය වේ; CSR රෙන්ඩරින් සහ SSG ස්ථිර හයිඩ්‍රේෂන් ද සහාය දක්වයි.

## භාවිත උදාහරණය

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'බ්ලොග්',
  [['2026', [['ඉංජින් නිකුතුව', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// පියවරෙන් පියවර හයිඩ්‍රේෂන් සහිත ස්ථිර DOM (ටැග් ඩ්‍රොප්‌ඩාউන් තෝරාගැනීම මවුන්ට් කිරීම)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## පරාමිති සහ අපනයන

- පෙරනිමි අපනයනය `Timeline(dom, title, group_li, onPick, extraRender)`: `{ setGroups, setActive, setTitle, unmount }` ආපසු ලබා දෙයි
- නාමික අපනයනය `timelineHydrate(root)`: SSR විසින් කෙළින්ම නිකුත් කළ `.TagFilter` ඩ්‍රොප්‌ඩාউන් එක `ui/TagFilter` බවට හයිඩ්‍රේට් කරයි; කාඩ්පතේ `data-tag` අනුව ගැළපෙන්නේ නැති කාඩ්පත් සහ හිස් වසර සඟවයි, ඉවත් කිරීමේ ශ්‍රිතයක් ආපසු ලබා දෙයි
