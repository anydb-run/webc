# Nút quay lại dạng kính mờ hình tròn

Nút quay lại dạng kính mờ hình tròn, tuân thủ cùng thông số với các nút công cụ toàn cục, hỗ trợ chuyển hướng liên kết và tùy chỉnh callback khi nhấp.

## Các điểm chính khi tích hợp

Chỉ cần truyền `Back(dom, href)` khi tạo liên kết. Khi tích hợp router thì truyền thêm `onTap(event)`, component sẽ chặn điều hướng mặc định của liên kết, để callback quyết định hướng đi. Nút thuần dùng địa chỉ rỗng. Khi gỡ điều hướng, gọi hàm unmount được trả về.

## Ví dụ sử dụng

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Tham số và giá trị trả về

- `dom`：nút gốc để gắn vào
- `href`：địa chỉ liên kết chuyển hướng, mặc định `'/'`; khi truyền chuỗi rỗng sẽ hiển thị dạng nút có thể nhấp
- `onTap(e)`：callback tùy chọn khi nhấp
- Giá trị trả về：hàm dọn dẹp `unmount()`, xóa nút và giải phóng sự kiện cùng đăng ký ngôn ngữ
