# Ô nhập mật khẩu có thể xem được

Chạy `webc add InputPassword`. Thành phần tái sử dụng nhãn nổi và ô nhập liệu gốc của [Input](https://webc.site/zh/ui/Input). Nhấp vào biểu tượng con mắt bên phải để chuyển đổi hiển thị/ẩn, giữ nguyên giá trị nhập và vị trí con trỏ.

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('Mật khẩu mới', 'Vui lòng nhập mật khẩu mới')
```

- `InputPassword(dom, value?, cls?)` mặc định ẩn mật khẩu, giá trị ban đầu để trống. `cls` hỗ trợ các [kiểu Input](https://webc.site/zh/ui/Input) như `Sm`, `Err`.
- Đăng nhập mặc định dùng `current-password`. Khi đăng ký hoặc đặt lại mật khẩu, đặt `input.autocomplete` thành `new-password`.
- `init(label, hint?)` cập nhật nhãn và gợi ý khi tập trung cùng lúc; bỏ qua gợi ý thì xóa gợi ý cũ. Có thể gọi trong callback `$i18n`. Văn bản đọc màn hình của nút xem do thành phần tự cập nhật.
- Đặt `input.disabled = true` thì ẩn nút xem. Gọi `unmount()` để xóa mật khẩu, loại bỏ nút và các listener.
