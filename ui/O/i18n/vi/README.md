# Tiêu đề phụ phân vùng vòng tròn màu xanh

Tiêu đề chương nhẹ với dấu vòng tròn rỗng màu xanh `#0071e3`, hỗ trợ gắn các slot điều khiển bổ sung ở phía bên phải.

## Điểm chính khi tích hợp

Chỉ cần truyền `O(dom, title)` là có thể tạo tiêu đề tiểu mục. Khi cần đặt nút thao tác ở bên phải, hãy cung cấp `rightRender(extra)`, trả về hàm hủy liên kết sự kiện để thành phần tiêu đề dọn dẹp. `setTitle(text)` khi cập nhật tiêu đề sẽ giữ nguyên nội dung bên phải.

## Ví dụ sử dụng

```js
const [setTitle, unmount] = O(section_el, 'Tài liệu thành phần')
```

## Tham số và giá trị trả về

- `dom`：Nút chủ để gắn
- `title`：Văn bản tiêu đề
- `rightRender(extra)`：Hàm render slot bên phải tùy chọn, có thể trả về hàm dọn dẹp
- Trả về `[setTitle, unmount]`：Hàm cập nhật tiêu đề và hàm dọn dẹp khi hủy gắn
