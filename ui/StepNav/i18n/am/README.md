# በአንድ ኮንቴነር ውስጥ ወደፊት መሄድና መመለስ

የቀጣዩን ገጽ በሚከፍቱበት ጊዜ፣ የቀደመውን ገጽ ኖዶችና ሊስነሮች መጀመሪያ ያጽዱ። ሲመለሱ፣ የተወሰነውን ፋንክሽን ጠርተው ገጹን እንደገና ይገነቡ፤ እንደ ቃለ ምስጢርና የማረጋገጫ ኮድ ያሉ የቅጽ ይዘቶችንም አይቀምሱ።

```js
const nav = StepNav(dom),
  show = (index) => {
    const body = $div(),
      [header, un_li] = nav.open(body, index ? () => show(0) : undefined),
      { init } = header()
    init(index ? 'ዝርዝር መረጃ' : 'ዝርዝር', 'ወደ ዝርዝር መመለስ')
    if (!index) {
      const button = $btn('Btn')
      $txt(button, 'ዝርዝር መረጃን ማየት')
      $add(body, button)
      un_li.push($on(button, 'tap', () => show(1)))
    }
  }

show(0)
```

- `nav.open(body, onBack?)` አዲስ ገጽን ያስገባል፣ `[header, un_li]` ይመልሳል። የዚህን ገጽ የማጽዳት ፋንክሽን ወደ `un_li` ይጨምራል።
- ርዕስ ሲያስፈልግ `header()`ን አንድ ጊዜ ጠርቱ። `init(title, backLabel)`ን በመጠቀም ጽሑፎቹን ያዘምኑ፣ ወይም የመለያዎቹን ባር ወደ `head` ያስገቡ። `setBack(fn)`ን በመጠቀም የመመለሻውን እርምጃ ይቀይሩ፤ `undefined`ን ስትላክሉ የመመለሻውን ቁልፍ ይደብቁ።
- `nav.back()` ከመመለሻ ቁልፉን ማጠቃቀም ጋር ተመሳሳይ ሚና አለው። ከኮንቴነሩ ሲወጡ `nav.unmount()`ን ጠርቱ።
