# NavMenu - Menu điều hướng phía trên có tính phản hồi

Trên máy tính để bàn, menu hiển thị theo chiều ngang các liên kết điều hướng dạng viên nang kính (mục đang hoạt động có hiệu ứng làm nổi bật bằng viền kép `.A`). Khi chiều rộng cửa sổ `<= 700px`, menu tự động thu gọn thành nút hamburger hình tròn; khi nhấp vào, menu ngăn kéo bên `ui/Side` sẽ hiện ra. Đồng thời, menu cũng hỗ trợ danh sách liên kết HTML `<a>` được kết xuất tĩnh và thủy hợp dần dần.

## Cách sử dụng

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Kết xuất phía client
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['Trang chủ', '/zh/', true],
    ['Tài liệu', '/zh/doc/dev', false],
    ['Thành phần', '/zh/ui/', false]
  ],
  document.body
)

// Thủy hợp dần dần cho HTML tĩnh SSG (giữ lại các thẻ <a> để tối ưu SEO)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Tính năng

- `.NavList > .NavLink` trên máy tính để bàn và `.NavDrawer > .NavLink` trong ngăn kéo trên di động dùng chung một trạng thái
- Trạng thái hoạt động `.A` sử dụng hiệu ứng kính và kết cấu viền kép `3px double`
- Hỗ trợ kết xuất trực tiếp từ SSG và kết xuất phía client trên web
