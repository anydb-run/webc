# Kiểm tra trạng thái nhập liệu bàn phím và kích hoạt hỗ trợ tiếp cận

Cung cấp phương thức xác định phần tử nhập liệu có thể chỉnh sửa và liên kết kích hoạt bằng phím Enter / Space, dùng cho các nút tùy chỉnh và phím tắt toàn cục.

## Ví dụ sử dụng

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Giao diện xuất

- `isEditable(el)`：Xác định xem nút có phải là `INPUT`, `TEXTAREA`, `SELECT` hoặc vùng có thể chỉnh sửa hay không
- `onKeyTap(el, fn)`：Liên kết sự kiện kích hoạt bằng phím `Enter` và `Space` cho nút không phải nút gốc, đồng thời trả về hàm hủy liên kết
