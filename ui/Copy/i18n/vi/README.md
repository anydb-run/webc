# Thành phần nút sao chép biểu tượng một cú nhấp (kèm thông báo bong bóng và tự động đặt lại)

Điều khiển sao chép biểu tượng nhỏ gọn, sau khi di chuột qua hoặc nhấp sẽ hiển thị trạng thái qua bong bóng nổi và tự động đặt lại sau hai giây.

## Ví dụ sử dụng

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Giải thích tham số

- `dom`：Nút mục tiêu để gắn kết
- `textGet()`：hàm đọc văn bản cần sao chép mỗi khi nhấp chuột, bắt buộc phải trả về một chuỗi ký tự
- Giá trị trả về：Hàm dọn dẹp `unmount()`, hủy các sự kiện, bộ hẹn giờ và đăng ký ngôn ngữ
