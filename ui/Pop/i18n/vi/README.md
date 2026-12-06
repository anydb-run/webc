# Thành phần gợi ý bong bóng lơ lửng hiệu ứng kính mờ, nhẹ gọn

Gắn bong bóng gợi ý lơ lửng theo bốn hướng trên, dưới, trái, phải quanh phần tử kích hoạt, hiện ra mượt mà khi di chuột, nhận tiêu điểm hoặc được kích hoạt có kiểm soát.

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
- `pos`: hướng bật lên, hỗ trợ `'top'`、`'bottom'`、`'left'`、`'right'`, mặc định `'top'`
- `cls`: tên lớp bổ sung gắn vào nút gốc
- Trả về `[setOpen, unmount]`: `setOpen(open, extra_cls)` dùng để đóng/mở có kiểm soát và gắn lớp trạng thái bổ sung (như `'Done'`), `unmount()` dùng để gỡ bỏ và dọn dẹp
