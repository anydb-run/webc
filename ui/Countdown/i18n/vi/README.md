# Đếm ngược dạng vòng tròn

Cung tròn màu đen thu ngắn dần theo thời gian, tâm vòng hiển thị số giây còn lại. Có thể đặt cạnh văn bản nút hoặc sử dụng độc lập.

```js
const [init, unmount] = Countdown(button, (remaining) => {
  button.disabled = remaining > 0
})
init(60)
```

- `Countdown(dom, onTick?)` trả về hàm khởi chạy và hàm hủy bỏ. Khi khởi chạy, callback được gọi ngay lập tức, sau đó cập nhật mỗi giây một lần; khi kết thúc, callback được gọi với `0` và vòng tròn được ẩn.
- `init(seconds, end?)` nhận tổng số giây và dấu thời gian kết thúc tùy chọn (mili giây). Nếu bỏ qua dấu thời gian kết thúc, đếm bắt đầu từ hiện tại. Khi khôi phục một bộ đếm ngược đã có, truyền vào tổng số giây và dấu thời gian kết thúc ban đầu, cung tròn giữ nguyên tiến trình hiện tại.
- Gọi lại `init` sẽ thay thế bộ đếm trước đó. `init(0)` kết thúc ngay lập tức, `unmount()` xóa bộ hẹn giờ và loại bỏ vòng tròn.
