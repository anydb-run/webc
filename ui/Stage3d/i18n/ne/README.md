# तीन-आयामी कैनवास र स्थिर बैकअप छवि

डिफ'ल्टमा सिधै WebGPU सुरु हुन्छ, होलडर इमेज रेंडर हुँदैन, र टाइमआउट पर्खल पनि राखिँदैन। मात्र घटेका गतिशील प्रभाव, WebGPU उपलब्ध नहुनु, इन्सियलाइजासन वा रेंडरिंग विफल हुनु, र डिभाइस हराउने अवस्थामा, JS ले डायनामिक रूपमा `<img class="StageFallback">` माउन्ट गर्छ, र पहिलो फ्रेम बहाल भएपछि स्वयं हटाइन्छ।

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

- `fallback_url`: JS `import` मार्फत समावेश गरिने स्ट्याटिक ब्याकअप SVG ठेगाना। CSS मा अब `::before` वा `--stage-image` प्रयोग हुँदैन।

- `poseMake()`: यस instance को animation state सृष्टि गर्ने।
- `render(device, canvas, pose)`: async गरी `[draw, stop, drop]` फर्काउने। frame submit गर्न नसक्दा `draw(force, rect)` ले `false` फर्काउने; `drop()` ले idle समयमा temporary render attachment free गर्न मिल्छ।
- `animate(host, pose, frame, hide, connect)`: drive loop र input लाई bind गरी cleanup function फर्काउने। `frame(force, rect, idle)` ले false value फर्काएमा यो frame `SKIP` फर्काउने; idle frame भएमा `STOP` फर्काउने। `hide?.()` ले viewport बाहिर जाँदा, page छिपेको बेला वा motion effect कम गर्दा sync reset गर्न प्रयोग हुन्छ।
- `companion`: optional companion canvas (जस्तै [3D wordmark](../../../Word3d/i18n/zh/README.md)), `(device, host, pose)` लिई `[sync, release, reset, connect, rest]` फर्काउने (अन्तिम दुई optional)। companion canvas fail भए पनि active canvas चलिरहन्छ।
- पहिलो mount मा motion reduce on छ भने component ले device request गर्दैन, motion effect पुनः सुरु भएपछि initialize गर्छ। device उपलब्ध नभए, initialize fail भए, draw exception आयो वा device हरायो भने static image कायम राख्ने, automatic retry गर्दैन।
- idempotent unmount function `unmount()` फर्काउने; async initialize गर्दा unmount भए पनि loop start हुँदैन।
