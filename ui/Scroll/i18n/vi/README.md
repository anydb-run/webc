# Container thanh cuộn lớp phủ ảo nhẹ

Ẩn thanh cuộn gốc và vẽ các thanh trượt kéo nổi trên cả hai trục dọc và ngang.

## Ví dụ sử dụng

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Tham số và giá trị trả về

- `dom`: nút host có chiều cao hoặc chiều rộng cố định phía ngoài
- `axis`: hướng cuộn, `'v'` (dọc) hoặc `'h'` (ngang)
- `cls`: tên lớp kiểu bổ sung
- Trả về `[inner, sync, unmount]`：vùng chứa nội dung, hàm tính toán lại kích thước và hàm hủy bỏ
