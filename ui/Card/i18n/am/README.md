# ልዩነት የሌላቸው ጠርተት ያላቸው የመስታወት ካርዶች እና ዝርዝሮች

የግልጽነት ያለው የመስታወት ባህሪ ያላቸው ሊንክ/አሠራር ካርዶች እና ለአካባቢው የሚስማማ የግሪድ ዝርዝር፤ ማውራራት ሲደረግ በቀኝ በኩል ቀጭን ቀስት ይታያል፣ የተጠቃለለ ሁኔታንም ይደግፋል።

## የአጠቃቀም ምሳሌ

```js
const [setList, unmount] = Card(
  host,
  [['Copy', 'በአንድ ጠቅ ማቅዳት ክፍል', '/Copy']],
  ([name]) => console.log(name)
)
```

## መለኪያዎች እና ማውጫዎች

- በነባሪ ማውጫ `Card(dom, item_li, onPick)` ነው፤ የካርድ ግሪዱን ያስገጥማል፣ እያንዳንዱ አባል `[name, brief, href?]` ሲሆን `[setList, unmount, setActive]`ን ይመልሳል
- በስም ማውጫ `cardOne(dom, name, brief, href, onTap)` ነው፤ አንድ ካርድ ያስገጥማል እና `unmount()`ን ይመልሳል
