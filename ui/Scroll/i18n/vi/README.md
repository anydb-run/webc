# Container thanh cuộn lớp phủ ảo nhẹ

Ẩn thanh cuộn gốc và vẽ các thanh trượt kéo nổi trên cả hai trục dọc và ngang.

## Các điểm chính khi tích hợp

Trước tiên, hãy dành cho phần tử chứa một chiều cao hoặc chiều rộng có thể cuộn, sau đó gắn nội dung con vào `inner` được trả về. Sau khi chèn, xóa nội dung một cách bất đồng bộ hoặc chuyển từ trạng thái ẩn sang hiển thị, hãy gọi `sync()` để cập nhật thanh cuộn. Khi gỡ bỏ, trước tiên hãy dọn dẹp nội dung con, sau đó gọi `unmount()`.

## Ví dụ sử dụng

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Tham số và giá trị trả về

- `dom`: nút host có chiều cao hoặc chiều rộng cố định phía ngoài
- `axis`: hướng cuộn, `'v'` (dọc) hoặc `'h'` (ngang)
- `cls` là tên lớp kiểu bổ sung. Đối với các danh sách dọc có chiều cao không cố định như hộp thả xuống, có thể sử dụng `Scroll(container, 'v', 'Fit')`, và đặt `max-height` trên nút gốc của thành phần cuộn `.Scroll.V.Fit`. Khi nội dung ít, chiều cao sẽ co lại theo nội dung; khi vượt quá giới hạn, không gian sẽ tự động được dành cho thanh cuộn.
- Trả về `[inner, sync, unmount]`：vùng chứa nội dung, hàm tính toán lại kích thước và hàm hủy bỏ
- Nếu cần lắng nghe sự kiện cuộn, định vị hoặc đặt lại, hãy sử dụng hàm xuất có tên `scrollView(inner)` để lấy nút cuộn thực tế.
