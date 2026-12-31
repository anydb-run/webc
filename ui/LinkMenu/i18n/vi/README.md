# Menu liên kết bên ngoài trên thanh trên cùng

Đặt nền tảng lưu trữ mã nguồn, tài khoản mạng xã hội hoặc các liên kết bên ngoài khác vào cùng một nút. Mỗi liên kết đều được mở ở tab mới; bạn cũng có thể dùng menu chuột phải của trình duyệt để sao chép địa chỉ.

```js
const [init, unmount] = LinkMenu(nav, [
  ['github', 'https://github.com/anydb-run/webc'],
  ['atomgit', 'https://atomgit.com/anydb/webc']
])
```

- `LinkMenu(dom, link_li)` hiển thị các liên kết theo thứ tự truyền vào. Mỗi mục có dạng `[tên khóa, địa chỉ]`, vui lòng truyền địa chỉ HTTP hoặc HTTPS đáng tin cậy.
- Danh sách trống sẽ không hiển thị nút. Chỉ có một mục, nhấp vào biểu tượng để mở liên kết trực tiếp. Nhiều mục, nhấp vào nút hoặc nhấn phím mũi tên lên/xuống để mở menu, sau đó dùng phím mũi tên để chọn và nhấn Enter để mở. Nhấn Esc để thu menu và đưa tập trung trở lại nút.
- `github` và `atomgit` có sẵn biểu tượng và tên nền tảng. Các khóa khác mặc định hiển thị biểu tượng liên kết và tên khóa. Tên khóa cũng là tên lớp CSS của liên kết; có thể dùng `:is(.LinkMenu.bsky, .LinkMenu .bsky)` để thiết lập `--link-icon: url('./svg/bsky.svg')`.
- Có thể gọi `init(tên menu, danh sách tên liên kết)` trong callback `$i18n`, cập nhật tên theo thứ tự gốc và giữ nguyên tập trung. Bỏ qua danh sách tên sẽ dùng tên mặc định. Liên kết đơn lẻ dùng mục đầu tiên trong danh sách làm tên nút.
- `unmount()` thu menu, gỡ bỏ các nút và bộ lắng nghe; có thể gọi nhiều lần.
