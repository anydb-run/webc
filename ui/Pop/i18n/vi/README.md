# Thành phần gợi ý bong bóng lơ lửng hiệu ứng kính mờ, nhẹ gọn

Bong bóng gợi ý có thể được đặt ở phía trên, dưới, trái hoặc phải của phần tử kích hoạt. Bong bóng sẽ hiển thị khi di chuột qua hoặc khi nhận focus bằng bàn phím, và sẽ ẩn đi ngay khi chuột được nhấp rồi di chuyển đi. Khi cần giữ bong bóng luôn hiển thị hoặc tương tác với nội dung bên trong, hãy gọi `setOpen(true)`, sau khi xong thì gọi `setOpen(false)` để bỏ cố định.

## Các điểm chính khi tích hợp

Cần có hai hàm render để lần lượt tạo vùng kích hoạt và nội dung bong bóng. Cả hai đều có thể trả về một hàm dọn dẹp. Khi điều khiển thủ công, hãy dùng `setOpen(true, cls)` để mở và gắn kèm kiểu trạng thái, `setOpen(false)` để đóng, và `unmount()` để giải phóng cả hai vùng.

## Ví dụ sử dụng

```js
const [setOpen, unmount] = Pop(
  container,
  (trig) => $txt(trig, 'Hover me'),
  (tip) => $txt(tip, 'Tooltip content'),
  'top'
)
```

## Tham số và giá trị trả về

- `dom`: nút chủ để gắn thành phần
- `triggerRender(trig)`: gắn nội dung vùng kích hoạt và có thể trả về hàm dọn dẹp
- `popRender(tip)`: gắn nội dung bong bóng và có thể trả về hàm dọn dẹp
- `pos`: Hướng hiển thị của bong bóng, hỗ trợ `'top'`, `'bottom'`, `'left'`, `'right'`, mặc định là `'top'`. Khi sử dụng `'start'` hoặc `'end'`, bong bóng sẽ tự động đổi vị trí theo hướng viết của trang.
- `cls`: tên lớp bổ sung gắn vào nút gốc
- Trả về `[setOpen, unmount]`: `setOpen(open, extra_cls)` dùng để đóng/mở có kiểm soát và gắn lớp trạng thái bổ sung (như `'Done'`), `unmount()` dùng để gỡ bỏ và dọn dẹp
