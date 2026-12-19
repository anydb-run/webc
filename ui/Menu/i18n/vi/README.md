# Thanh menu điều hướng thanh bên mờ gắn trần

Bảng điều hướng gắn trần và cạnh bên bằng kính lỏng liền mạch (không có bóng đổ bên ngoài), thông qua `var(--nav-top, 68px)` để thu gọn/hiện ra cùng thanh điều hướng phía trên một cách mượt mà, đồng thời định vị và giới hạn chiều cao vùng hiển thị. Tích hợp sẵn đường phân cách tiêu đề, thụt lề nhiều cấp (`.L3`) và thanh chỉ báo màu xanh lam ở bên trái cho trạng thái hiện tại, hỗ trợ CSR (Dynamic Rendering) và SSG (Progressive Hydration).

## Các điểm chính khi tích hợp

Chỉ cần truyền vào danh sách `[label, href, active, level]` là có thể giữ nguyên hành vi gốc của liên kết. Khi cần điều hướng nội bộ, hãy truyền `onPick(href, index, label)`, mục được chọn sẽ được cập nhật trước. Menu tĩnh hiện có có thể dùng trực tiếp `menuHydrate` để liên kết. Khi gỡ bỏ, hãy gọi hàm dọn dẹp tương ứng.

## Ví dụ sử dụng

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { init, setActive, unmount } = Menu(host, navigate)
init('Tài liệu', [
  ['Bắt đầu nhanh', '#start', true],
  ['Cấu trúc thư mục', '#tree', false, 3]
])

// Kết xuất DOM tĩnh bằng thủy hợp dần
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Tham số và xuất

- `Menu(dom, onPick = null, cls = '')` gắn thanh bên và trả về `{ root, init, setActive, unmount }`. `cls` được thêm vào tên lớp của nút gốc.
- `init(title, item_li)` đồng bộ cập nhật tiêu đề và danh sách liên kết. Mỗi mục là `[label, href, active?, level?]`, nếu `level` lớn hơn 2 sẽ dùng các lớp thụt lề như `.L3`, nếu bỏ qua sẽ được xử lý như mục cấp một. Khi tiêu đề là chuỗi rỗng, thanh tiêu đề sẽ bị ẩn.
- `setActive(indexOrHref)` cập nhật mục hiện tại theo chỉ số bắt đầu từ không hoặc địa chỉ liên kết, đồng thời cuộn đến vị trí hiển thị.
- Sau khi truyền `onPick(href, index, label)`, trước khi nhấp vào liên kết, mục hiện tại sẽ được cập nhật, việc chuyển hướng gốc sẽ bị chặn và hàm callback sẽ được gọi; sau khi callback hoàn tất, ứng dụng sẽ quyết định việc điều hướng.
- Xuất có tên `menuHydrate(root, onPick = null)`: trực tiếp tiếp quản nút `.Menu` đã được tiền kết xuất và trả về `[setActive, unmount]`. Nếu nút thiếu `.MenuList`, sẽ trả về hàm thao tác rỗng.
