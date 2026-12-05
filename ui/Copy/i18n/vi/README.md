# Thành phần nút sao chép một lần nhấp (có thông báo trạng thái thành công và tự động đặt lại)

Điều khiển sao chép đa nền tảng, chạy trên Web và Lynx bằng cùng một bộ nguyên ngữ hàm.

## Ví dụ sử dụng

```js
import Copy from './Copy/_.js'

const unmount = Copy(container, () => 'https://webc.site')
```

## Giải thích tham số

- `dom`：Nút mục tiêu để gắn kết
- `textGet`: hàm `() => string` dùng để đọc văn bản cần sao chép khi nhấn vào nút sao chép
- Giá trị trả về: hàm dọn dẹp `unmount()`, hủy các sự kiện và đăng ký ngôn ngữ
