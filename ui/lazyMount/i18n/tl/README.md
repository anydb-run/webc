# Mga Module na Asynchronous Mounting at Retry Loader

Isang pure JS na asynchronous sandbox mounting tool na awtomatikong nagpapakita ng pure CSS na [Load](../Load/) loading animation habang nagma-mount, at humahawak sa race condition cancellation, error capture, at pag-render ng retry button para sa dynamic na `import()`, habang awtomatikong nagre-recycle ng lifecycle ng mga sub-module kapag nag-u-unmount.

## Halimbawa ng Paggamit

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Nabigo ang pag-load, i-click para subukang muli'
)
```

## Mga Parameter at Return Value

- `host`: Ang container node para sa mounting
- `loader`: Isang module loading function na nagre-return ng Promise `() => import(...)`, na kailangang mag-default export ng `(dom) => unmount`
- `onReady`: Opsyonal na completion callback (na-trigger pagkatapos ng matagumpay na mounting o pag-render ng retry button)
- `errTextGet`: Opsyonal na function para makuha ang error text `() => string`
- Nagre-return ng `unmount()` cleanup function, na kinakansela ang hindi pa tapos na pag-load at nag-u-unmount sa mga na-mount nang child view
