# NavMenu - Menu điều hướng phía trên có tính phản hồi

Trên máy tính, các liên kết điều hướng dạng viên nang kính độc lập được hiển thị theo chiều ngang (tái sử dụng `.BtnP` của `Btn`, có cùng chiều cao và chất liệu với `.BtnC` bên phải, mục đang chọn `.A` được đánh dấu bằng bóng lõm vào trong). Khi chiều rộng cửa sổ `<= 700px`, giao diện tự động thu gọn thành nút hamburger hình tròn. Lần nhấp đầu tiên sẽ tải điều hướng ngăn kéo bên `ui/Side` theo yêu cầu, đồng thời hỗ trợ danh sách liên kết HTML `<a>` được kết xuất tĩnh và thủy hợp hóa dần.

## Các điểm chính khi tích hợp

Gọi `NavMenu(dom, pop_dom?, onPick?)` để gắn, trả về `[init, setActive, unmount]`. Dùng `init(items, active?)` để đồng thời thiết lập các liên kết và trang hiện tại, mỗi mục chỉ cần `[label, href]`. Trang hiện tại có thể truyền địa chỉ liên kết hoặc chỉ số bắt đầu từ 0, nếu bỏ qua sẽ giữ nguyên lựa chọn trước đó. Để chuyển đổi riêng trang hiện tại, dùng `setActive(key)`.

Điều hướng trên máy tính và ngăn kéo di động dùng chung `onPick(href, index, label)` tùy chọn, không cần trả về giá trị. Sau khi truyền hàm callback, ứng dụng sẽ xử lý việc chuyển hướng. Đối với điều hướng tĩnh, gọi `navMenuHydrate` để liên kết với các liên kết đã có, khi gỡ bỏ thì gọi hàm dọn dẹp được trả về.

## Cách sử dụng

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Kết xuất phía client
const [init, setActive, unmount] = NavMenu(nav_left, document.body)
init([
  ['Trang chủ', '/zh/'],
  ['Tài liệu', '/zh/doc/dev'],
  ['Thành phần', '/zh/ui/']
], '/zh/')

// Thủy hợp dần dần cho HTML tĩnh SSG (giữ lại các thẻ <a> để tối ưu SEO)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Tính năng

- Trên desktop, `.NavList > .NavLink.BtnP` và trong ngăn kéo di động `.NavDrawer > .NavLink` dùng chung cùng một trạng thái
- Trên desktop, kiểu dáng của các liên kết hoàn toàn đến từ `.BtnP`, không có khung viền bổ sung; cạnh trái thẳng hàng với vùng nội dung trang `.PageW`, không cần bù trừ bằng margin âm
- Hỗ trợ kết xuất trực tiếp từ SSG và kết xuất phía client trên web

## Tham số và xuất ra

- Mặc định xuất `NavMenu(dom, pop_dom = null, onPick = null)`, trả về `[init, setActive, unmount]`. `pop_dom` là vùng chứa để gắn ngăn kéo di động, nếu bỏ qua sẽ dùng nút gốc của menu.
- `init(items, active = lựa chọn trước đó)` thiết lập danh sách liên kết và mục hiện tại. Mỗi mục là `[label, href]`, `active` có thể truyền địa chỉ liên kết hoặc chỉ số bắt đầu từ không.
- `setActive(indexOrHref)` cập nhật mục hiện tại và thu gọn ngăn kéo di động. `onPick(href, index, label)` được kích hoạt khi nhấp trên máy tính hoặc trong ngăn kéo, trước khi kích hoạt đã cập nhật mục hiện tại và ngăn chặn hành vi chuyển hướng gốc.
- Xuất có tên `navMenuHydrate(root, pop_dom = $root(), onPick = null)`: tiếp quản `.NavMenu` đã được kết xuất trước, `pop_dom` mặc định là nút gốc của trang, trả về hàm gỡ bỏ. Nếu thiếu nút hoặc danh sách, trả về hàm không thực hiện gì.
