# Thanh thông báo tin nhắn nhẹ dạng xếp chồng (hỗ trợ trạng thái thường và lỗi)

Hiển thị các thanh thông báo nổi chồng lên nhau ở góc trên bên phải màn hình, có thể đóng thủ công hoặc tự động biến mất.

## Điểm chính khi tích hợp

Một đoạn văn bản dùng `toast(msg)` hoặc `toastErr(msg)`. Khi cần nhúng thao tác vào thì dùng `toastRender(render)`, `render(body, close)` có thể trả về hàm dọn dẹp. Đối với thông báo kéo dài, đặt thời gian hết hạn là 0, đồng thời lưu lại hàm đóng được trả về để gọi khi kết thúc tác vụ.

## Ví dụ sử dụng

```js
toast('Đã lưu thay đổi', 3)
toastRender((body, close) => {
  body.textContent = 'Nội dung tùy chỉnh'
  close()
})
Lỗi yêu cầu mạng
```

## Tham số và xuất ra

- `toast(msg, timeout_s = 5, dom = null)`: Hiển thị thanh thông báo văn bản thuần và trả về hàm đóng `close()`, khi `timeout_s = 0` sẽ không tự động đóng
- `toastRender(render, timeout_s = 5, dom = null)`: `render(body, close)` tùy chỉnh nội dung và trả về hàm dọn dẹp
- `toastErr(msg, timeout_s = 5, dom = null)`: Dùng chung cơ chế nền, hiển thị thanh thông báo văn bản với kiểu lỗi màu đỏ
- Xuất mặc định giống như `toast`
