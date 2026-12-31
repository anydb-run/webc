# Ảnh đại diện hình tròn

Chạy `webc add Avatar`. Hiển thị ảnh đại diện trong danh sách tài khoản hoặc hồ sơ cá nhân, ảnh được cắt thành hình tròn lấy tâm.

```js
import Avatar from './ui/Avatar/_.js'

const unmount = Avatar(host, '/avatars/mira.webp', 'Mira')
```

- `Avatar(dom, url, alt?)` gắn ảnh và trả về hàm hủy gắn. Nếu đã có biệt danh bên cạnh ảnh thì bỏ qua văn bản thay thế.
- Nếu không có địa chỉ ảnh đại diện thì không cần gắn. Khi tải ảnh thất bại, thành phần sẽ tự xóa, không hiển thị chữ cái đầu, ảnh giữ chỗ hay ảnh lỗi.
- Ảnh đại diện tĩnh có thể dùng hàm xuất có tên `avatarClass(dom, cls, alt?)`. Đặt `background-image: url('./svg/sunset.svg')` cho `.Avatar.Sunset`, gọi `avatarClass(host, 'Sunset', 'Mira')` là được. Giá trị trả về cũng là hàm hủy gắn.
- Đường kính mặc định là 40 pixel, điều chỉnh kích thước bằng cách đặt `--avatar-size` trên vùng chứa. Khi rời trang, gọi `unmount()`.

[Auth](https://webc.site/zh/ui/Auth) sử dụng địa chỉ ảnh đại diện tùy chọn của danh sách tài khoản. Ảnh nằm ở cuối hàng tài khoản. Ảnh của tài khoản đã đăng xuất được áp dụng bộ lọc grayscale, các tài khoản khác giữ nguyên màu sắc.
