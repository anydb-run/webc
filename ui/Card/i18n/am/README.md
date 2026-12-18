# ልዩነት የሌላቸው ጠርተት ያላቸው የመስታወት ካርዶች እና ዝርዝሮች

የግልጽነት ያለው የመስታወት ባህሪ ያላቸው ሊንክ/አሠራር ካርዶች እና ለአካባቢው የሚስማማ የግሪድ ዝርዝር፤ ማውራራት ሲደረግ በቀኝ በኩል ቀጭን ቀስት ይታያል፣ የተጠቃለለ ሁኔታንም ይደግፋል።

## የአጠቃቀም ምሳሌ

```js
const [setList, setActive, unmount] = Card(
  host,
  [['Copy', 'በአንድ ጠቅ ማቅዳት ክፍል', '/Copy']],
  ([name]) => console.log(name)
)
```

## መለኪያዎች እና ማውጫዎች

- በነባሪ `Card(dom, item_li, onPick)`ን ያውጣል፦ የካርድ ግሪድን ያስገጥማል፣ እያንዳንዱ አባል `[name, brief, href?]` ነው፣ `[setList, setActive, unmount]`ን ይመልሳል
- በስም ማውጫ `cardOne(dom, name, brief, href, onTap)` ነው፤ አንድ ካርድ ያስገጥማል እና `unmount()`ን ይመልሳል
