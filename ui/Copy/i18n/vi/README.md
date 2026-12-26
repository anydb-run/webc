# Thành phần nút sao chép biểu tượng một cú nhấp (kèm thông báo bong bóng và tự động đặt lại)

Khi di chuột sẽ hiển thị "Sao chép". Sau khi ghi vào clipboard sẽ hiển thị "Đã sao chép", nếu trình duyệt từ chối ghi sẽ hiển thị "Sao chép thất bại". Thông báo tự động trở lại trạng thái ban đầu sau hai giây.

## Các điểm chính khi tích hợp

Truyền hàm lấy văn bản vào `Copy(dom, textGet)`. Ví dụ, để sao chép nội dung ô nhập liệu dùng `Copy(dom, () => input.value)`, giá trị hiện tại chỉ được đọc khi nhấp chuột. Khi văn bản thay đổi không cần gắn lại. Khi rời trang, gọi hàm unmount được trả về.

## Ví dụ sử dụng

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Giải thích tham số

- `dom`：Nút mục tiêu để gắn kết
- `textGet()`：hàm đọc văn bản cần sao chép mỗi khi nhấp chuột, bắt buộc phải trả về một chuỗi ký tự
- Giá trị trả về：Hàm dọn dẹp `unmount()`, hủy các sự kiện, bộ hẹn giờ và đăng ký ngôn ngữ
