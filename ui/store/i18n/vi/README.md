# Đọc ghi khóa-giá trị lưu trữ cục bộ bền vững

Bao bọc an toàn việc đọc ghi chuỗi của `localStorage` trên trình duyệt, tương thích với SSR hoặc môi trường không có quyền lưu trữ.

## Ví dụ sử dụng

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## Các giao diện xuất ra

- `storeRead(key)`：Đọc giá trị chuỗi theo khóa, trả về chuỗi rỗng khi không có môi trường lưu trữ hoặc giá trị trống
- `storeWrite(key, val)`：Ghi giá trị chuỗi theo khóa, bỏ qua một cách lặng lẽ khi `key` trống hoặc môi trường không hỗ trợ
