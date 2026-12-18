# Nút quay lại dạng kính mờ hình tròn

Nút quay lại dạng kính mờ hình tròn, tuân thủ cùng thông số với các nút công cụ toàn cục, hỗ trợ chuyển hướng liên kết và tùy chỉnh callback khi nhấp.

## Ví dụ sử dụng

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Tham số và giá trị trả về

- `dom`：nút gốc để gắn vào
- `href`：địa chỉ liên kết chuyển hướng, mặc định `'/'`; khi truyền chuỗi rỗng sẽ hiển thị dạng nút có thể nhấp
- `onTap(e)`：callback tùy chọn khi nhấp
- Giá trị trả về：hàm dọn dẹp `unmount()`, xóa nút và giải phóng sự kiện cùng đăng ký ngôn ngữ
