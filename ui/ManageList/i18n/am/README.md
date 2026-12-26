# የቅድሚያ ስሪትና የአሠራር ምናባዊ ዝርዝር

በቅድሚያ ከፍተኛ ከዝቅተኛ ወደ ታች ያሳያል፤ ተመሳሳይ ቅድሚያ ያላቸው ደግሞ የመጀመሪያውን ቅደም ተከተል ይጠብቃሉ። የአሁኑን መለያ ወይም ዋና የመገናኛ መረጃዎችን በመጀመሪያው ረድፍ ለማስቀመጥ ተስማሚ ነው። የመጀመሪያው ዝርዝር አይለወጥም።

```js
const unmount = ManageList(
  dom,
  [['Mira', 2], ['Kai', 1]],
  ([, state]) => state,
  ([name], { row, menu }) => {
    const label = $span(),
      init = menu([[() => select(name)]])
    $txt(label, name)
    $add(row, label)
    init(name, ['መርጥ'])
  }
)
```

`render(item, { row, tools, menu, un_li })` ለእያንዳንዱ መረጃ አንድ ጊዜ ይሠራል። ዋናውን ክፍል በ `row` ላይ፣ ምስል ወይም ተጨማሪ ቁልፍን ደግሞ በ `tools` ላይ ያስገቡ። የመሳሪያዎቹ ክፍል ባዶ ከሆነ በራሱ ይዘልቃል።

`menu([[pick, iconClass?], ...])` [DropMenu](https://webc.site/zh/ui/DropMenu)ን ይጠቀማል፤ ከመረጡ በኋላ `pick(trigger)`ን ይጠራል። የሚመለሰው `init(title, label_li)` ደግሳ ጽሑፉን በቦታው ላይ ማዘመን ይችላል። ተጨማሪ ተከታይ ማስተላለፎችንና የንዑስ ክፍሎችን የማጽዳት ተግባራትን ወደ `un_li` ያክሉ፤ ገጹን ሲወጡ `unmount()`ን ይጠሩ።

## መለኪያዎችና የሚያወጡት

`ManageList(dom, item_li, priority, render)` የማጽዳት ተግባርን ይመልሳል።

- `dom` የሚገጠምበት መያዣ ነው፣ `item_li` የመጀመሪያው የመረጃ ሰንጠረዥ ነው፣ `priority(item)` ደግሞ የቁጥር ቅድሚያን ይመልሳል፤ ከፍተኛ ከዝቅተኛ ወደ ታች በተረጋጋ ሁኔታ ይመደባል፣ የመጀመሪያው ሰንጠረዥ አይለወጥም።
- `render(item, context)` ለእያንዳንዱ መረጃ ይዘትን ይፈጥራል፤ `context` ደግሞ `row`፣ `tools`፣ `menu` እና `un_li`ን ይይዛል። `row` ዋናው የረድፍ ኖድ ነው፣ `tools` የመሳሪያዎቹ ክፍል ኖድ ነው፣ `un_li` ደግሞ ተከታይ ማስተላለፎችንና የንዑስ ክፍሎችን የማጽዳት ተግባራትን ይሰበስባል።
- `menu(action_li)` የአሠራር ምናባዊ ዝርዝርን ይፈጥራል፤ በ `action_li` ውስጥ ያለው እያንዳንዱ አባል `[pick, iconClass?]` ነው፣ የሚመለሰው ደግሞ የDropMenu የመጀመሪያ ማስጀመሪያ ተግባር `init(title, label_li)` ነው።
