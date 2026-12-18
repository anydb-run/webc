# NavMenu - Menu điều hướng phía trên có tính phản hồi

Trên desktop, các liên kết điều hướng dạng viên nang kính độc lập được hiển thị theo chiều ngang (tái sử dụng `.BtnP` của `Btn`, có cùng chiều cao và chất liệu với `.BtnC` bên phải, mục đang chọn `.A` được đánh dấu bằng hiệu ứng đổ bóng lõm vào trong). Khi chiều rộng viewport `<= 700px`, chúng tự động thu gọn thành một nút hamburger hình tròn; khi nhấp vào sẽ hiện ra ngăn kéo điều hướng `ui/Side` bên cạnh, đồng thời hỗ trợ danh sách liên kết HTML `<a>` được kết xuất tĩnh với cơ chế thủy hợp hóa lũy tiến.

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

- Trên desktop, `.NavList > .NavLink.BtnP` và trong ngăn kéo di động `.NavDrawer > .NavLink` dùng chung cùng một trạng thái
- Trên desktop, kiểu dáng của các liên kết hoàn toàn đến từ `.BtnP`, không có khung viền bổ sung; cạnh trái thẳng hàng với vùng nội dung trang `.PageW`, không cần bù trừ bằng margin âm
- Hỗ trợ kết xuất trực tiếp từ SSG và kết xuất phía client trên web
