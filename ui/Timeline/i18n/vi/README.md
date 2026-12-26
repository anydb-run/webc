# Điều hướng dòng thời gian thẻ ngày tháng nhóm theo năm

Danh sách thẻ ngày được nhóm theo năm, dành cho danh sách bài blog và nhật ký phiên bản; trên desktop là thanh bên sticky, màn hình hẹp（`<= 860px`）chuyển thành danh sách thông thường có chiều rộng bằng trang, hỗ trợ kết xuất CSR và thủy tĩnh SSG.

## Các điểm chính khi tích hợp

Dòng thời gian lấy danh sách nhóm làm nguồn dữ liệu. Sau khi truyền `onPick(href, name)`, ứng dụng xử lý việc chuyển hướng. `init(title, group_li)` đồng bộ cập nhật tiêu đề, phân nhóm theo năm và tổng số. `setActive(indexOrHref)` cập nhật riêng mục hiện tại. Trang tĩnh chỉ cần gọi `timelineHydrate(root)` để tiếp quản việc lọc theo thẻ.

## Ví dụ sử dụng

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const [init, setActive, unmount] = Timeline(host, navigate)
init('Blog', [
  ['2026', [['Phát hành engine', '12-06', '/blog/release', true, '2026-12-06']]]
])

// Thủy tĩnh lũy tiến DOM tĩnh（gắn bộ lọc thẻ dạng danh sách thả xuống）
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Tham số và xuất

- `Timeline(dom, onPick = null, extraRender = null)` trả về `[init, setActive, unmount]`.
- `init(title, group_li)` cập nhật tiêu đề, các nhóm và số lượng. Mỗi nhóm có dạng `[Năm, Danh sách bài viết]`, mỗi bài viết có dạng `[Tiêu đề, Ngày, Liên kết, Trạng thái đã chọn, Ngày ISO]`. Liên kết mặc định là chuỗi rỗng, trạng thái đã chọn mặc định là false, khi bỏ qua ngày ISO sẽ sử dụng văn bản ngày hiển thị.
- `setActive(indexOrHref)` cập nhật mục hiện tại theo chỉ số bắt đầu từ không hoặc địa chỉ liên kết. Khi truyền `onPick(href, name)`, việc nhấp vào thẻ sẽ ngăn chặn chuyển hướng gốc và gọi hàm callback; sau khi callback hoàn tất, ứng dụng sẽ quyết định việc điều hướng.
- `extraRender(act)` nhận nút vùng thao tác khi gắn lần đầu, có thể thêm nút hoặc thành phần và trả về hàm dọn dẹp.
- Xuất có tên `timelineHydrate(root)`: thủy hợp menu thả xuống `.TagFilter` được render trực tiếp từ SSR thành `ui/TagFilter`, ẩn các thẻ không khớp và các năm trống dựa trên `data-tag` của thẻ, sau đó trả về hàm hủy gắn.
