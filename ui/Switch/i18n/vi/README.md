# Chuyển đổi một cài đặt

Nhấp vào văn bản, nhấp vào công tắc hoặc tập trung rồi nhấn phím cách đều có thể chuyển đổi. Công tắc sử dụng ô đánh dấu gốc, hỗ trợ gửi biểu mẫu, đặt lại và thao tác bằng bàn phím.

```js
const [input, init, unmount] = Switch(dom, true, showAvatar)
init('Ảnh đại diện hiện có')
```

- `Switch(dom, checked, onChange)` mặc định ở trạng thái tắt. Khi người dùng chuyển đổi, hàm `onChange(checked)` tùy chọn sẽ được gọi và nhận một giá trị boolean.
- `init(text)` thiết lập nhãn hiển thị và tên đọc cho trình đọc màn hình. Có thể gọi lại khi thay đổi ngôn ngữ mà trạng thái công tắc vẫn được giữ nguyên.
- Sử dụng `input.checked` để đọc hoặc thiết lập trạng thái. Việc gán giá trị trong mã không kích hoạt hàm callback. Thiết lập `input.disabled = true` để tạm thời vô hiệu hóa công tắc.
- Gọi `unmount()` để xóa nút và các trình lắng nghe sự kiện.
