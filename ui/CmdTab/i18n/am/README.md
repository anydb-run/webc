# የብዙ ምንጮች ትዕዛዝ የመቀየሪያ ፓነል

`Tab`፣ `Select`፣ `Code` እና `store`ን የሚያዋህድ የተዋሃደ ትዕዛዝ ማሳያ ፓነል፤ በታብ ርዕስ ውስጥ የድርብ ምርጫዎችን መጥቀም፣ ከትዕዛዝ ውጤት ጋር በቅጽበት የሚሰራ ግንኙነት እና የአካባቢ ምርጫዎችን በረጅም ጊዜ ለማስቀመጥ ይደግፋል።

## የማገናኛ ዋና ነጥቦች

እያንዳንዱ ሻንጣ `renderCmd(value)`ን መቅረብ አለበት፤ ይህም ከአሁኑ ምርጫ ጋር የሚዛመደውን የአዘዝ ስትሪንግ ይመልሳል። ዳርፕዳውን ምርጫዎች ሲሌዩ ባዶ ዝርዝር ይላክ። ሻንጣዎችና ዳርፕዳውኖች እያንዳንዳቸው የተለያዩ የማከማቻ ቁልፎችን ይጠቀማሉ። ውጫዊ መለኪያዎች ከተለወጡ `refresh()`ን በመጠቀም አዘዞቹን እንደገና ያስሉ፤ በማስወገድ ጊዜም `unmount()`ን ይጠቀሙ።

## የአጠቃቀም ምሳሌ

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'መስመር ላይ',
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      'ላካል',
      [
        ['bun', 'bun'],
        ['npx', 'npx']
      ],
      (pm) => (pm === 'bun' ? 'bun x' : pm) + ' @webc.site/cli add Box',
      'sh',
      'pm_key'
    ]
  ],
  'online',
  'tab_key'
)
```

## መለኪያዎች እና የመመለሻ እሴቶች

- `dom`፦ የሚቀመጠው ዋና ኖድ
- `tab_li`፦ ማረጃ ትህሳስ ዝርዝር `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`፣ ከእነዚህ ውስጥ `opt_li` `[[value, label, meta?], ...]` ትህሳስ ዝርዝር ነው
- `active_val`፦ በነባሪ የሚነቃው የታብ ቁልፍ እሴት
- `store_key`፦ የሚመረጥ የታብ ምርጫን በረጅም ጊዜ ለማስቀመጥ የሚውል የቁልፍ ስም
- የሚመልሰው `[setLabels, refresh, unmount]`፦ የታብ ርዕሶችን በዳይናሚክ ለመዘመን፣ የትዕዛዝ ይዘትን በግድ ለማሳደስ እና ለማስወገድ የሚረዱ ተግባራት
