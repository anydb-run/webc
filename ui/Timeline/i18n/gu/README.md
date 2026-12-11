# વર્ષ પ્રમાણે જૂથબદ્ધ તારીખ કાર્ડ ટાઇમલાઇન નેવિગેશન

બ્લૉગ લેખોની યાદી અને વર્ઝન લૉગ માટેનું સ્ટિકી વર્ષ ટાઇમલાઇન નેવિગેશન, જે ડેસ્કટોપ પર બાહ્ય છાયા વિનાના લિક્વિડ ગ્લાસ કાર્ડ અને `3px double` પસંદગી બૉર્ડર સાથે દેખાય છે, મોબાઇલ પર (`<= 860px`) આપોઆપ આડી સ્નૅપ સ્લાઇડિંગ રેલમાં સંકુચિત થાય છે અને `Side` સંપૂર્ણ આર્કાઇવ ડ્રોઅર સાથે જોડાય છે, તથા CSR રેન્ડરિંગ અને SSG સ્ટેટિક હાઇડ્રેશનને સપોર્ટ કરે છે.

## ઉપયોગનું ઉદાહરણ

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'બ્લૉગ',
  [['2026', [['એન્જિન રિલીઝ', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// સ્ટેટિક DOM નું પ્રોગ્રેસિવ હાઇડ્રેશન
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## પેરામીટરો અને એક્સપોર્ટ્સ

- ડિફૉલ્ટ એક્સપોર્ટ `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`：`{ setGroups, setActive, setTitle, unmount }` પરત આપે છે
- નેમ્ડ એક્સપોર્ટ `timelineHydrate(root, pop_dom, onPick)`：મોબાઇલ પર હાઇલાઇટ થયેલા કાર્ડને મધ્યમાં લાવે છે અને ટ્રિગર બટન માટે આર્કાઇવ ડ્રોઅર માઉન્ટ કરે છે, તથા અનમાઉન્ટ ફંક્શન પરત આપે છે
