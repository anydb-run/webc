# Container thanh cuộn ảo overlay hai đầu siêu nhẹ

Ẩn thanh cuộn gốc và vẽ thanh trượt kéo nổi trên cả hai trục dọc và ngang, tương thích Web và Lynx `scroll-view`.

## Ví dụ sử dụng

```js
import Scroll from './Scroll/_.js'
import { $add, $div } from '@webc.site/web'

const [inner, unmount, sync] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Tham số và giá trị trả về

- `dom`: nút host có chiều cao hoặc chiều rộng cố định phía ngoài
- `axis`: hướng cuộn, `'v'` (dọc) hoặc `'h'` (ngang)
- `cls`: tên lớp kiểu bổ sung
- Trả về `[inner, unmount, sync]`: container nội dung, hàm hủy bỏ và hàm tính lại kích thước
