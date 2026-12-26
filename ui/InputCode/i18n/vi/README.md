# Nhập mã xác minh và đếm ngược gửi lại

Chạy `webc add InputCode`. Một thành phần sẽ gắn hai ô nhập liệu cho tài khoản và mã xác minh, đồng thời thiết lập hai dòng văn bản một lần.

```js
const [[email, code], init, unmount] = InputCode(form, sendCode)
init('Email', 'Mã xác minh', 'Vui lòng nhập mã xác minh trong email')
code.required = true
```

- `InputCode(dom, sendCode, type = 'email')` mặc định sử dụng email, tài khoản là trường bắt buộc. Khi định dạng không hợp lệ, thông báo sẽ hiển thị bên dưới ô tài khoản và việc gửi sẽ bị dừng. Đối với biểu mẫu tin nhắn, truyền vào `'tel'`, sau đó gọi `init('Số điện thoại', 'Mã xác minh', 'Vui lòng nhập mã xác minh trong tin nhắn')`.
- `init(account_label, code_label, hint?)` cập nhật tại chỗ hai nhãn và thông báo mã xác minh. Nếu bỏ qua tham số thông báo, thông báo cũ sẽ được xóa. Khi chuyển đổi ngôn ngữ, giá trị nhập liệu, tiêu điểm và thời gian đếm ngược vẫn được giữ nguyên.
- `sendCode(account, signal)` nhận một chuỗi email hoặc số điện thoại đã loại bỏ khoảng trắng đầu và cuối cùng với `AbortSignal`. Hàm có thể trả về trực tiếp số giây chờ, hoặc trả về `Promise<number>`. Ví dụ minh họa mặc định trả về `60`, tức là cho phép gửi lại sau 60 giây. Khi triển khai thực tế, cần dựa vào số giây do máy chủ trả về.
- Chỉ số dương mới bắt đầu đếm ngược. Trả về `0` có nghĩa là chưa gửi, khi xảy ra lỗi nút sẽ hiển thị thông báo thử lại. Trong quá trình gửi, nút hiển thị hiệu ứng [Load](https://webc.site/zh/ui/Load); sau khi gửi thành công, nút hiển thị "Đã gửi" và [hiệu ứng đếm ngược dạng vòng tròn](https://webc.site/zh/ui/Countdown). Khi di chuột, chạm hoặc dùng bàn phím để chọn tiêu điểm, người dùng có thể xem thông báo gửi lại. Không thể gửi lại trong quá trình gửi và đếm ngược. Khi thành phần bị hủy tải, yêu cầu gửi sẽ bị dừng.
- Sau khi gửi thành công, tiêu điểm sẽ được đặt vào ô nhập mã xác minh. `code.value` là một chuỗi và giữ lại các số không ở đầu. Khi chuyển đổi tài khoản hoặc sau khi gửi thành công, mã xác minh cũ cùng thông báo lỗi tương ứng sẽ được xóa sạch. Khi quay lại tài khoản cũ, thời gian đếm ngược còn lại sẽ được khôi phục.
- `unmount()` hủy tải hai dòng nhập liệu, hủy yêu cầu, đồng thời dọn dẹp mã xác minh, bộ hẹn giờ và các trình lắng nghe.

## Biểu mẫu đã có ô nhập tài khoản

Trong ví dụ, `initSender` là hàm `init` được xuất ra từ thành phần này.

```js
const mount = initSender(sendCode),
  [code, init, unmount] = mount(form, account)
init('Mã xác minh', 'Vui lòng nhập mã xác minh trong email')
```

`account` là một ô nhập liệu gốc có sẵn do biểu mẫu quản lý. Việc tái sử dụng cùng một `mount` cho phép giữ lại thời gian đếm ngược giữa các biểu mẫu. Đối với đăng nhập bằng tin nhắn, đăng ký và đặt lại mật khẩu, mỗi trường hợp sẽ tạo một trình gửi riêng biệt và đếm ngược độc lập.

Khi kết hợp với [InputPhone](https://webc.site/zh/ui/InputPhone), hãy sử dụng `mount(form, phone.input, phone.number)`. Tham số thứ ba tùy chọn là một hàm dùng để đọc chuỗi tài khoản; việc gửi, kiểm tra thay đổi tài khoản và đếm ngược đều sử dụng số điện thoại đầy đủ do hàm này trả về.
