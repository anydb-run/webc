# વર્ષ પ્રમાણે જૂથબદ્ધ તારીખ કાર્ડ ટાઇમલાઇન નેવિગેશન

બ્લૉગ આર્ટિકલ યાદી અને વર્ઝન લૉગ માટે વર્ષ-આધારિત તારીખ કાર્ડ યાદી; ડેસ્કટોપ પર સ્ટિકી સાઇડબાર તરીકે કામ કરે છે, સાંકડી સ્ક્રીન (`<= 860px`) પર પેજ-પહોળાઈ ધરાવતી સામાન્ય યાદીમાં ઘટે છે; CSR રેન્ડરિંગ અને SSG સ્ટેટિક હાઇડ્રેશનનું સમર્થન કરે છે.

## ઉપયોગનું ઉદાહરણ

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'બ્લૉગ',
  [['2026', [['એન્જિન રિલીઝ', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// પ્રગતિશીલ હાઇડ્રેશન સ્ટેટિક DOM (ટૅગ ડ્રૉપડાઉન ફિલ્ટર માઉન્ટ કરવા)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## પેરામીટરો અને એક્સપોર્ટ્સ

- ડિફૉલ્ટ એક્સપોર્ટ `Timeline(dom, title, group_li, onPick, extraRender)`: `{ setGroups, setActive, setTitle, unmount }` પાછું આપે છે
- નામિત એક્સપોર્ટ `timelineHydrate(root)`: SSR-રેન્ડર્ડ `.TagFilter` ડ્રૉપડાઉનને `ui/TagFilter` તરીકે હાઇડ્રેટ કરે છે, કાર્ડના `data-tag` મુજબ અનુરૂપ ન હોય તેવા કાર્ડ અને ખાલી વર્ષ-સમૂહો છુપાવે છે, અનમાઉન્ટ ફંક્શન પાછું આપે છે.
