# ሶስት ልኬታዊ ካንጋስ እና ሌሎባለብ ምስል

በቅድሚያ WebGPU በቀጥታ ይጀምራል፣ ፕላስሆልደር ምስል አይሳዝም፣ የጊዜ ገደብ መጠበቅም አይቀመጥም። የእንቅስቃሪ ውጤት ሲቀንስ፣ WebGPU ሲጠፋ፣ መጀመሪያ ወይም ማድረጊያ ሲያልፋ፣ እና መሣሪያ ሲጠፋ ብቻ፣ በ JS በቅልጥፍት `<img class="StageFallback">` ይገባል፣ የመጀመሪያው ፎርም ሲመለስም በራስ-ራሱ ይወገዳል።

```html
<div class="Stage3d Mark" aria-hidden="true"><canvas></canvas></div>
```

```stylus
.Mark
  width 160px

  &>canvas
    inset 0
    width 100%
    height 100%
```

```js
import logo_url from './res/logo.svg'

const unmount = Stage3d(host, poseMake, render, animate, companion, logo_url)
```

- `fallback_url`፡ በ JS `import` የሚገኘው ገጭ የድጋፍ SVG አድራሻ። CSS `::before` ወይም `--stage-image` እንደገና አያጠቀምም።

- `poseMake()`፡ የዚህ አቅራቢያን የእንቅብኝት ሁኔታ መፍጠር።
- `render(device, canvas, pose)`፡ ግገማዊ ሲሆን `[draw, stop, drop]` ያመለሳል። ምስልን ማስገባት ሲጽፋ `draw(force, rect)` `false` ያመለሳል፤ `drop()` በግራታ ወቅት ልጁን የማስቀመጫ መገጃዎችን ማንጸባራቅ ይችላል።
- `animate(host, pose, frame, hide, connect)`፡ የእንቅብኝት ማውረዳኝ ሳይክል እና ግባትን ያገናዛል ሆነው የማጽዳት ተግባር ያመለሳል። `frame(force, rect, idle)` ክፉ ዋጋ ሲመልስ ፍሬሙ `SKIP` ይመለሳል፣ የግራታ ፍሬም `STOP` ይመለሳል፤ `hide?.()` ከማየት ገጽታ ሲወጣ፣ ገጽታ ሲደበቅ ወይም እንቅስቃሴ ሲቀነስ በተመጣጣፊ መገጋጠም ያገለግላል።
- `companion`፡ መፈለጊያ የላቀ ኮማንዮን ካናቫስ (ለምሳሌ [ሶስት ማዕበል ምልክት](../../../Word3d/i18n/zh/README.md))፣ `(device, host, pose)` ይቀበላል እና `[sync, release, reset, connect, rest]` ያመለሳል (መጨረሻዎቹ ሁለት ሊሳጡ ይችላሉ)። ኮማንዮን ካናቫስ ሲጋጭ ዋናው ካናቫስ ማለፊት ይቀጥላል።
- የመጀመሪያ ማያያዝ ወቅት እንቅስቃሴ ማነስ ሲቀስቅስ ይሆን አክባሪው መሣሪያ አይጠይቅም፤ እንቅስቃሴ ሲመለስ ከዚያ በኋላ ይገነባል። መሣሪያ በጽፈት ሲሆን፣ ግንባታ ሲጠፋ፣ ምስል ማስቀመጫ ሲጋጭ ወይም መሣሪያ ሲጠፋ ለጋ ያለውን ስዕል ይጠበቃል፣ በተራው ሳይደግም።
- የማግለባ ተግባር `unmount()` ያመልሳል፤ ግገማዊ ግንባታ መካከል ማግለብ ማውረዳኝ ሳይክል ሳይጀምር ያቆማል።

## በፍላጎት መሠረት የሚጫን ትእይንት

በመነሻ ገጽ እይታ ውስጥ ከ `Stage3d/lazy.js` `lazyStage`ን አስገባ። የመሳያውን፣ የፍርግርግ እና የሼደር ማስገቢያዎችን በትእይንቱ ሞዱል ውስጥ አስቀምጣቸው፤ በነባሪ የሚለቀቀው የመገጣጠሚያ ተግባር መያዣውን ተቀብሎ የማስወገጃ ተግባር ይመልሳል። እይታው የማይንቀሳቀስ አቀማመጥ ስታይሎችን ቀድሞ ያስገባል።

```js
const mount = lazyStage(() => import('./scene.js'), logo_url)
const unmount = mount(host)
```

አሳሹ WebGPU ካልሰጠ ወይም ተጠቃሚው የተቀነሰ ተንቀሳቃሽነት ካበራ ብቻ የመጠባበቂያ ምስሉን ያሳያል። ተንቀሳቃሽነቱ ከተመለሰ በኋላ ትእይንቱን መጫን ይጀምራል። ማስገባቱ ካልተሳካ የመጠባበቂያ ምስሉን ይይዛል፤ ከማስወገዱ በኋላ የተጠናቀቀ ማስገባት እንቅስቃሴውን አይጀምርም።
