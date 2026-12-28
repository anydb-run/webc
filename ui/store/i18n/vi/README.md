# Đọc ghi khóa-giá trị lưu trữ cục bộ bền vững

Bao bọc an toàn việc đọc ghi chuỗi của `localStorage` trên trình duyệt, tương thích với SSR hoặc môi trường không có quyền lưu trữ.

## Các điểm chính khi tích hợp

Truyền vào một khóa lưu trữ không rỗng và một chuỗi giá trị. `storeRead(key)` trả về chuỗi rỗng khi không có bản ghi hoặc bộ lưu trữ không khả dụng. Khi cần lưu trữ dữ liệu có cấu trúc, bên gọi tự chọn phương thức mã hóa. Các thành phần khác nhau sử dụng các khóa độc lập để tránh ghi đè lên tùy chọn của nhau.

## Ví dụ sử dụng

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## Các giao diện xuất ra

- `storeRead(key)`：Đọc giá trị chuỗi theo khóa, trả về chuỗi rỗng khi không có môi trường lưu trữ hoặc giá trị trống
- `storeWrite(key, val)`：Ghi giá trị chuỗi theo khóa, bỏ qua một cách lặng lẽ khi `key` trống hoặc môi trường không hỗ trợ
