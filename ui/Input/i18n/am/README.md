# የሚንሳፈፍ መለያ የፈሳሽ መስታወት የግቤት ሳጥን

በንጹሕ CSS የተገነባ የሚንሳፈፍ መለያ የግቤት ሳጥን፤ ግቤት ሳይኖር መለያው በመሃል ተቀምጦ የቦታ ምልክት ሆኖ ያገለግላል፣ ስለታም ሲደረግ ወይም ይዘት ሲኖር ደግሞ በሙሉነት ተጠብቶ ወደ ላይ ጫፍ መለያነት ይቀየራል፤ በተጨማሪም ቋንቋ ሲቀየር የግቤት ይዘትንና ስለታምን ሳይጠፋ መለያውንና ምልክቱን በቦታው ለማዘመን የሚያስችል ቀላል የማስገጠሚያ ፈንክሽን ይሰጣል።

## የአጠቃቀም ምሳሌ

```js
const [in_email, setEmail, un_email] = Input(form, '', 'email'),
  [in_pass, setPass, un_pass] = Input(form, '', 'password'),
  [in_url, setUrl, un_url] = Input(form, DEFAULT_URL, 'url', 'Sm Mono'),
  un_t = $i18n((email, pass, pass_hint, verify_url) => {
    setEmail(email)
    setPass(pass, pass_hint(8))
    setUrl(verify_url)
  })
```

በንጹሕ HTML ገጽ ላይም የንጹሕ CSS ስታይሉን ለመጠቀም የሚከተለውን መዋቅር በቀጥታ መጻፍ ይቻላል፦

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span>Email</span>
</label>
```

## መገናኛዎችና መለኪያዎች

- `Input(dom, val = '', type = 'text', cls = '')`፦ በ `dom` ላይ `<label class="Input">`ን ያስገጥማል፣ እንዲሁም `[ipt, set, unmount]`ን ይመልሳል
- `ipt`፦ የመነሻ `<input>` ኤለመንት ሲሆን `.value`ን በቀጥታ መንበብና መጻፍ ወይም `.disabled = true` ማድረግ ይቻላል
- `set(label, hint?)`፦ የሚንሳፈፉትን መለያ ጽሑፍ በቦታው ያዘምናል፤ `hint` ሲላክ የስለታም ሁለተኛ ምልክትንም በተመሳሳይ ያዘምናል（`hint` ሳይላክ ወይም ባዶ ከሆነ `' '` በራሱ ይጠበቃል፣ ይህም የCSS ሁኔታ ለመቀየር ያስገዝማል）
- `unmount()`፦ ነዳፍቱን ያስወግዳል፣ እንዲሁም ማጽዳት ያደርጋል

## የስታይል ክፍሎችና የሁኔታ ማብራሪያ

- `.Input`፦ በነባሪ `52px` ቁመት ያለው የፈሳሽ መስታወት የሚንሳፈፍ የግቤት ሳጥን ሲሆን፣ የRTL አቀማመጥንና በስለታም ጊዜ የሚታየ ብርሃን ቀለበትን ይደግፋል
- `.Input.Sm`፦ `42px` ቁመትና `10px` ክብ ጠርዝ ያለው ቀላል ስሪት ሲሆን፣ ለመሣሪያ አሞሌዎችና ለተደራጁ የቅጽ ረድፎች ተስማሚ ነው
- `.Input.Mono`፦ የግቤት ይዘቱን ወደ ሞኖስፔስ ፊደል `--font-mono` ይቀይራል፣ መለያዎቹ ግን መደበኛ ያልሆነ ሰረገላ ፊደል ይጠቀማሉ
- `.Input.Err`፦ የስህተት ምርመራ ሁኔታ ሲሆን፣ ጠርዙ፣ የስለታም ብርሃን ቀለበቱ፣ ጠርሙና የሚንሳፈፉት መለያ በሁሉም ሁኔታዎች ወደ ማስጠንቀቂያ ቀይ ቀለም ይቀየራሉ
- `input:disabled`፦ በራሱ የተዘጋ ሁኔታን ያሳያል፤ ግልጽነቱ የቀነሰ ግራጫ ጀርባና የተዘጋ ጠርሙስ ይሰጣል
