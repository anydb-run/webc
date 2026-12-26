# Kiểm tra trạng thái nhập liệu bàn phím và kích hoạt hỗ trợ tiếp cận

Cung cấp phương thức xác định phần tử nhập liệu có thể chỉnh sửa và liên kết kích hoạt bằng phím Enter / Space, dùng cho các nút tùy chỉnh và phím tắt toàn cục.

## Các điểm chính khi tích hợp

Khi tích hợp kích hoạt bằng bàn phím cho các điều khiển tùy chỉnh, dùng `onKeyTap(el, fn)` để liên kết phím Enter và phím cách, và khi tháo gỡ thì thực thi hàm hủy liên kết được trả về. Nút gốc đã có sẵn hành vi kích hoạt bằng bàn phím. Đối với phím tắt của trang, có thể dùng `isEditable(event.target)` để loại trừ trường nhập văn bản trước.

## Ví dụ sử dụng

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Giao diện xuất

- `isEditable(el)`：Xác định xem nút có phải là `INPUT`, `TEXTAREA`, `SELECT` hoặc vùng có thể chỉnh sửa hay không
- `onKeyTap(el, fn)`：Liên kết sự kiện kích hoạt bằng phím `Enter` và `Space` cho nút không phải nút gốc, đồng thời trả về hàm hủy liên kết

## Danh sách, lưới và tab

- `verticalStep(event)` trả về `-1` khi nhấn phím lên và `1` khi nhấn phím xuống.
- `horizontalStep(event, root?)` xử lý phím trái và phải dựa theo hướng đọc. Mặc định dùng hướng của tài liệu; khi truyền vào vùng chứa thì xác định theo hướng bố cục thực tế của vùng chứa đó.
- Hai hàm này chỉ ngăn chặn hành vi mặc định của phím mũi tên tương ứng. Các phím khác, phím trong quá trình nhóm chữ của phương thức nhập và sự kiện đã được xử lý đều trả về `0`.
- `cycleIndex(index, delta, size)` chuyển vòng ở hai đầu danh sách theo bước `1` hoặc `-1`. Khi chưa chọn thì bắt đầu từ mục đầu hoặc mục cuối; danh sách trống trả về `-1`.
