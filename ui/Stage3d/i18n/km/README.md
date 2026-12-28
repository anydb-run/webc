# កេណវាស 3D និងរូបភាពជំនួសស្តាទិក

ត្រង់ចេញផ្តើម WebGPU ដោយលំនាំចាប់ដៃ មិនបង្ហាញរូបភាពជំនួស ក៏មិនកំណត់ពេលអាក្រាតរង់ចាំដែរ។ តែនៅពេលកាត់បន្ថយចលនា WebGPU មិនអាចប្រើបាន ការដំណើរការចាប់ផ្តើម ឬរូបភាពមិនជោគជ័យ និងពេលឧបករណ៍បាត់បង់ ទើប JS ភ្ជាប់ `<img class="StageFallback">` ដោយឌីណាមិច ហើយដកចេញដោយស្វ័យប្រវត្តិ បន្ទាប់ពីក្តាររូបទីមួយដំណើរការឡើងវិញ។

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

- `fallback_url`៖ អាសយដ្ឋាន SVG ជំនួសស្តាទិក ដែលបាននាំចូលតាមរយៈ JS `import`។ CSS មិនប្រើ `::before` ឬ `--stage-image` ទៀតទេ។

- `poseMake()`: បង្កើតស្ថានភាពការរំញ័រសម្រាប់ instance នេះ។
- `render(device, canvas, pose)`: ត្រឡប់ជា async [draw, stop, drop]។ នៅពេលមិនអាចដាក់រូបភាពបាន `draw(force, rect)` ត្រឡប់ `false`; `drop()` អាចបង់សេសបង្ហាញពេលជាវេលាស្ងៀម។
- `animate(host, pose, frame, hide, connect)`: ភ្ជាប់វដ្តបើកបរ និង input រួចត្រឡប់អនុគមន៍សម្អាត។ ពេល `frame(force, rect, idle)` ត្រឡប់ false ជំហាននេះត្រឡប់ `SKIP` ជំហានស្ងៀមត្រឡប់ `STOP`; `hide?.()` ប្រើសម្រាប់លុបត្រឡើងវិញជាសំដឺមពេលចេញពី viewport លាក់ទំព័រ ឬពេលកាត់បន្ថយកម្រិតការរំញ័រ។
- `companion`: canvas ដៃគូមិនចាំបាច់មាន (ឧទាហរណ៍ [ម៉ាកពាក្យ 3D](../../../Word3d/i18n/zh/README.md)) ដែលទទួល `(device, host, pose)` រួចត្រឡប់ `[sync, release, reset, connect, rest]` (ពីរធាតុចុងក្រោយអាចលុប)។ ពេល canvas ដៃគូបរាជ័យ មិនជំរាលលើការរំញ័រចម្បងបន្តដំណើរការ។
- ពេល mount ដំបូងបើកជម្រើសបន្ថយការរំញ័រ មុខងារមិនសុំឧបករណ៍ រង់ចាំរហូតដល់បង្វិលត្រឡើងវិញជម្រើសការរំញ័រ ទើប initialize ម្ដងទៀត។ ពេលឧបករណ៍មិនអាចប្រើបាន ការ initialize បរាជ័យ បញ្ហាពេល draw ឬឧបករណ៍បាត់ រក្សាទុករូបភាពស្តាទិក មិន retry ដោយស្វ័យប្រវត្តិ។
- ត្រឡប់អនុគមន៍ unmount ដែល idempotent `unmount()` ទោះទាក់ទាញចេញកំឡុង initialize ជា async ក៏មិនបើកវដ្តម្ដងទៀត។
