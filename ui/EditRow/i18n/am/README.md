# በዋናው ረድፍ ላይ አርትዖት አድርጎ ይቀምስ

በግራ በኩል የስርዓተ መረጃ ስምና የአሁኑ እሴት ይታያሉ፤ ባዶ እሴት ሲሆን የስርዓተ መረጃ ስም ብቻ ይታያል። የጸሐፊ ምልክቱን ሲጠቁ ለቦታው ይሸጋገራል፤ ለመቀመስ Enterን ወይም ለመሰረዝ Escን ጫን። የስርዓተ መረጃ ማረጋገጫ በ [Input](https://webc.site/zh/ui/Input) ይከናወናል። ማስተላለፉ ሲቅርፅ ወይም ጥያቄው ስህተት ሲፈጠር ከማጠቃለያው በላይ ማሳወቂያ ይታያል፤ ረቂቁ ለደግሞ ላኪያ ይቀመሳል።

```js
const editor = (form, value) => {
    const [input, label, drop] = Input(form, value)
    label('ከተማ')
    inputRequired(input)
    return [input, () => input.value.trim() || null, drop]
  },
  [init, start, unmount] = EditRow(dom, 'Lisbon', editor, onSaved)

init('በሚኖርበት ከተማ', 'የከተማውን ስም ጻፍ')
```

- `EditRow(dom, value, editor, onSaved?, render?)` የአሁኑን ጽሑፍና አርታዒውን ይቀበላል። በነባሪ እንደ ጽሑፍ ይታያል፤ `render(dom, value)`ን በመጠቀም ምስል ለብሶ፣ ሌሎች ይዘቶችንም ማሳየት ይቻላል፤ ምርጫዊ የማጽዳት ፈንክሽንን ይመልሳል።
- `editor(form, value)` `[የመጀመሪያው የመግቢያ ሳጥን, submit, unmount]`ን ይመልሳል። ሲላክ `submit()` ይጠራል፤ በተሳካ ሁኔታ አዲስ የማሳያ ጽሑፍን ይመልሳል፣ ሲቅርፅ `null`ን ይመልሳል፣ ስህተት ሲፈጠር ደግሞ በቀጥታ ይለቃል። አሲንክ�
- `init(title, invalid?, action?)` የስርዓተ-መስኮቱን ስም፣ የመንጋገጫ ማሳወቂያ እና የምልክት ማሳወቂያ ያዘምናል፤ በአሁኑ ጊዜ የሚቀርጸውን ይዘት ይጠብቃል። ውጫዊ ቁልፍም `start(button)`ን ጠርቶ ማስተካከያን ሊጀምር ይችላል።
- በተሳካ ሁኔታ ከተጠናቀቀ በኋላ `onSaved(value)` ይጠራል። `unmount()`ን ጠርቶ የቅጹን እና የሚታየውን ይዘት ያጽዳል፤ ቀደም ሲል የተላለፈ ማስቀመጫ ግን ጠራሪውን ያሳውቃል።

## የሚታየ መስመርን እና ቅጹን በገለጽ ለውስት መጠቀም

- `editLine(dom, onEdit, pos?)` የሚታየውን መስመር ይመልሳል። `init(title, value, action)`ን ጠርቶ ጽሑፉን ያዘምናል። በግራ በኩል ያለው `leading` ጌብ ማስገባት ይችላል፣ `current` ደግሞ የአሁኑን እሴት ያሳያል። ፔንሲሉ [Pop](https://webc.site/zh/ui/Pop)ን በመጠቀም የአሠራር ማሳወቂያ ያሳያል፤ ቦታው በነባሪነት በግራ በኩል ነው። ፔንሲሉን ሲጫኑ `onEdit` ይጠራል፤ ከገጹ ሲወጡ `unmount()` ይጠራል።
- `editForm(dom, editor, value, onSaved, onCancel)` በተወሰነ መያዣ ውስጥ ቅጹን ያስገባል፣ `[init, unmount]` ይመልሳል። `init(invalid)`ን ጠርቶ የመንጋገጫ ማሳወቂያ ያዘጋጃል። አርታዒው ሦስተኛ ማስገቢያ እንደ የማስቀመጫ ቁልፍ ሊቀበል ይችላል፤ ይዘቱ ሙሉ በሙሉ ከዘጋጀ በፊት `disabled` ይዘጋል።
- አንድ አጭር ጽሑፍ መስመርን ብቻ ሲቀይሩ፣ [InlineEdit](https://webc.site/zh/ui/InlineEdit)ን በቀጥታ መጠቀም ይቻላል።
