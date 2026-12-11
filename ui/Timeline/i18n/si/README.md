# වසර අනුව කාණ්ඩගත කළ දින කාඩ්පත් කාලරේඛා නැවිගේෂන්

බ්ලොග් ලිපි ලැයිස්තු සහ සංස්කරණ ලොග් සඳහා වූ තිරයට සම්බන්ධ වූ වසර කාලරේඛා නැවිගේෂන් එකකි; මේස්කරු පද්ධතිවල එය පිටත සෙවණැලි නොමැති දියර වීදුරු කාඩ්පත් සහ `3px double` තෝරාගැනීමේ රාමුවෙන් පෙන්වන අතර, ජංගම පද්ධතිවලදී (`<= 860px`) ස්වයංක්‍රීයව තිරස් අතට ඇදගත හැකි ස්ලයිඩ් රේලයක් බවට පරිවර්තනය වී `Side` සම්පූර්ණ ගබඩා ඩ්‍රෝවරය සමඟ භාවිත වේ; CSR රෙන්ඩරින් සහ SSG ස්ථිර හයිඩ්‍රේෂන් ද සහාය කරයි.

## භාවිත උදාහරණය

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'බ්ලොග්',
  [['2026', [['ඉංජින් නිකුතුව', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// පියවරෙන් පියවර හයිඩ්‍රේට් කළ ස්ථිර DOM
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## පරාමිති සහ අපනයන

- සාමාන්‍ය අපනයනය `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`: `{ setGroups, setActive, setTitle, unmount }` ආපසු ලබා දෙයි
- නම්ගත අපනයනය `timelineHydrate(root, pop_dom, onPick)`: ජංගම පද්ධතියේ ඉහළ කාඩ්පත කේන්ද්‍රීයව පිහිටුවන අතර උත්තේජක බොත්තමට ගබඩා ඩ්‍රෝවරය සම්බන්ධ කරයි; ඉවත් කිරීම ශක්තිය ආපසු ලබා දෙයි
