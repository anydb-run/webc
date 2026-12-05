# Nút chuyển đổi đa ngôn ngữ và cửa sổ bật lên chọn cuộn ảo

Tích hợp danh sách ngôn ngữ từ `@i18n.site/lang`, kết hợp với `Box` và `Scroll` để mang lại trải nghiệm chuyển đổi ngôn ngữ không cần làm mới trang.

## Ví dụ sử dụng

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Mô tả giao diện

- Mặc định xuất `I18n(dom, code_li, pop_dom, onPick)`: gắn nút biểu tượng ngôn ngữ và trả về `unmount()`
- Xuất có tên `i18nOpen(pop_dom, code_li, onPick, onClose)`: trực tiếp mở cửa sổ chọn ngôn ngữ
