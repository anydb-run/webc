# Menu thả xuống chọn một mục có mũi tên

Chạy `webc add DropChoice`. Thích hợp để chuyển đổi một chế độ bên cạnh tiêu đề cố định. Mục hiện tại sử dụng chữ màu xanh lam và mũi tên SVG bên trái, khi mở lại thì tiêu điểm sẽ nằm ở mục hiện tại.

```js
import DropChoice from './ui/DropChoice/_.js'

const [init, unmount] = DropChoice(tab, [byPassword, bySms])
init('Đăng nhập bằng điện thoại', ['Đăng nhập bằng mật khẩu', 'Đăng nhập bằng SMS'], 0)
```

- `DropChoice(dom, pick_li, cls?)` lần lượt nhận các hàm callback của tùy chọn, kiểu mặc định của nút kích hoạt là `BtnIco`。
- `init(title, label_li, index?)` đặt tên đọc màn hình, văn bản tùy chọn và chỉ số mục được chọn bắt đầu từ không. Lần đầu tiên mặc định chọn mục đầu tiên. Khi đổi ngôn ngữ, bỏ qua chỉ số để giữ nguyên lựa chọn.
- Sau khi chọn, menu thu lại và gọi hàm callback tương ứng. Phím mũi tên lên/xuống để di chuyển tiêu điểm, phím Esc để hủy. `unmount()` xóa nút, bảng điều khiển và các trình lắng nghe.
- Đối với thao tác một lần, sử dụng [DropMenu](https://webc.site/zh/ui/DropMenu); đối với lưới biểu tượng, sử dụng [DropGrid](https://webc.site/zh/ui/DropGrid)。
