# Thành phần chuyển tab (hỗ trợ panel tùy chọn và lưu trữ cục bộ)

Thành phần thanh tab đa nền tảng, hỗ trợ chuyển tab điều hướng thuần túy và chế độ xem tab có panel nội dung.

## Ví dụ sử dụng

```js
import Tab from './Tab/_.js'
import { $txt } from '@webc.site/web'

const [setVal, unmount] = Tab(
  container,
  [
    ['bun', 'bun', (panel) => $txt(panel, 'bun x @webc.site/cli add Copy')],
    ['npx', 'npx', (panel) => $txt(panel, 'npx @webc.site/cli add Copy')]
  ],
  'bun',
  (val) => console.log('tab:', val),
  'my_pm_tab'
)
```

## Tham số và giá trị trả về

- `dom`: Nút vật chủ để gắn
- `item_li`: Mảng cấu hình tab `[[val, label, renderPanel?], ...]`, trong đó `label` hỗ trợ chuỗi hoặc hàm
- `active_val`: Giá trị mục được chọn mặc định
- `onChange(val)`: Hàm gọi lại khi mục được chọn thay đổi
- `store_key`: Tên khóa lưu trữ cục bộ `localStorage` tùy chọn
- Trả về `[setVal, unmount]`: Hàm chuyển chủ động và hàm dọn dẹp
