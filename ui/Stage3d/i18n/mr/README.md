# तीन-आयामी कॅनवास आणि स्थिर बॅकअप इमेज

सुरुवातीपासून WebGPU direct start होते; placeholder render होत नाही, timeout देखील set होत नाही. फक्त reduced motion, WebGPU उपलब्ध नसणे, initialization किंवा draw failure, आणि device lost या वेळीच JS डायनॅमिकली `<img class="StageFallback">` mount करते, आणि पहिली frame परत आल्यावर आपोआप remove होते.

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

- `fallback_url`: JS `import` द्वारे आणलेले static fallback SVG address. CSS मध्ये `::before` किंवा `--stage-image` आता वापरले जात नाही.

- `poseMake()`: या instance ची अ‍ॅनिमेशन स्थिती तयार करते.
- `render(device, canvas, pose)`: async मध्ये `[draw, stop, drop]` परतावते. फ्रेम सबमिट करता येत नसल्यास `draw(force, rect)` हे `false` परतावते; `drop()` निष्क्रिय काळात अस्थायी रेंडर अ‍ॅटॅचमेंट मुक्त करू शकते.
- `animate(host, pose, frame, hide, connect)`: चालक लूप आणि इनपुट लाउंड करून क्लीनअप फंक्शन परतावते. `frame(force, rect, idle)` खोटी किंमत (falsy) परतावल्यास हा फ्रेम `SKIP` परतावतो, निष्क्रिय फ्रेम `STOP` परतावतो; `hide?.()` हे व्ह्यूपोर्टबाहेर जाताना, पान दडवताना किंवा गतिशील प्रभावांची तीव्रता कमी करताना एकसंकीत रीसेट करण्यासाठी वापरले जाते.
- `companion`: व्वकळ्यावरील सहकारी कॅनव्हास (उदा. [त्रिमिती वर्डमार्क](../../../Word3d/i18n/zh/README.md)), जो `(device, host, pose)` प्राप्त करतो व `[sync, release, reset, connect, rest]` परतावतो (शेवटची दोन व्वकळ्यावर). सहकारी कॅनव्हास अपयशी झाल्यास मुख्य कॅनव्हास चालू ठेवण्यावर परिणाम होत नाही.
- पहिल्या mount दरम्यान गतिशील प्रभावांची तीव्रता कमी असल्यास घटक उपकरणाची विनंती करत नाही; गतिशील प्रभाव पूर्ववत झाल्यावरच इनिशियलायझेशन करतो. उपकरण उपलब्ध नसल्यास, इनिशियलायझेशन अपयशी झाल्यास, ड्रॉ एक्सेप्शन आल्यास किंवा उपकरण हरवल्यास स्थिर प्रतिमा जपून ठेवली जाते, स्वयंचलित पुनःप्रयत्न केला जात नाही.
- आइडेम्पोटेन्ट `unmount()` फंक्शन परतावतो; async इनिशियलायझेशन दरम्यान unmount केले तरी लूप सुरू होत नाही.
