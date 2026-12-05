# Thanh thông báo tin nhắn nhẹ dạng xếp chồng (hỗ trợ trạng thái thường và lỗi)

Hiển thị các thanh thông báo nổi chồng lên nhau ở góc trên bên phải màn hình, có thể đóng thủ công hoặc tự động biến mất, tương thích với Web và Lynx.

## Ví dụ sử dụng

```js
import { toast, toastErr } from './Toast/_.js'

toast('Đã lưu thay đổi', 3)
Lỗi yêu cầu mạng
```

## Tham số và xuất ra

- `toast(msg_or_render, timeout_s = 5, dom, cls)`：Hiển thị thanh thông báo và trả về hàm đóng `close()`, khi `timeout_s = 0` thì không tự động đóng
- `toastErr(msg_or_render, timeout_s = 5, dom)`：Hiển thị thanh thông báo lỗi với kiểu dáng màu đỏ
- Xuất mặc định giống như `toast`
