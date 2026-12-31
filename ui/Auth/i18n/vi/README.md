# Vỏ đăng nhập và tài khoản có thể cắm

`Auth` chịu trách nhiệm đăng nhập, đăng ký, hộp thoại đặt lại mật khẩu và điều phối luồng nhúng, bản thân không chứa bất kỳ triển khai kênh cụ thể, nền tảng bên thứ ba hay danh sách tài khoản nào. Quản lý trạng thái, broadcast và các hằng số giao thức nằm trong module script thuần [user](../user/), các tính năng cụ thể được đăng ký theo nhu cầu thông qua `use(...)`:

- [AuthAccount](../AuthAccount/): danh sách đa tài khoản, chuyển đổi, đăng xuất và gỡ bỏ
- [AuthMail](../AuthMail/): đăng nhập bằng email và mật khẩu, đăng ký và đặt lại mật khẩu
- [AuthSms](../AuthSms/): đăng nhập bằng điện thoại và mật khẩu, đăng nhập bằng mã xác thực SMS, đăng ký và đặt lại mật khẩu
- [AuthOauth](../AuthOauth/): đăng nhập ủy quyền bằng tài khoản bên thứ ba

## Tải và chuyển đổi

- Khi mở, tài khoản và giao diện được đọc song song. Nếu đã có bản chụp nhanh tài khoản, sẽ đi thẳng đến bước tương ứng.
- Thanh tab, menu con và ô nhập liệu của bước hiện tại được tải song song, dùng chung một [Load](../Load/). Khi chuyển đổi phương thức đăng nhập, thanh tab đã tải vẫn có thể thao tác; sau khi rời khỏi bước, các kết quả đến muộn sẽ bị bỏ qua.
- Khi bật đăng nhập bên thứ ba, nút ủy quyền và biểu mẫu đăng nhập được tải song song. Biểu mẫu có thể nhập liệu ngay khi sẵn sàng; nếu nút ủy quyền tải thất bại, có thể thử lại riêng lẻ. Chỉ khi phương thức đăng nhập bên thứ ba khả dụng, nó sẽ hiển thị thông báo đang tải.
- Mã vùng điện thoại, mã xác minh và nội dung thỏa thuận được tải theo yêu cầu. Khi chuyển đổi lặp lại phương thức đăng nhập đã tải, sẽ sử dụng trực tiếp dữ liệu đã lưu trong bộ nhớ đệm.

## Cách sử dụng cơ bản

```js
import { init, onAuth, use } from './ui/user/_.js'
import { authOpen } from './ui/Auth/_.js'
import authAccount from './ui/AuthAccount/_.js'
import authMail from './ui/AuthMail/_.js'

init(accountLi, switchAccount, signout, signoutAll, forget, settings, agreementUrl)
use(
  authAccount(),
  authMail(loginEmail, sendEmail, resetEmail, signupEmail)
)
const off = onAuth((uid, rows) => {
  console.log(uid, rows)
})
```

- Khi chỉ kích hoạt một phương thức đăng nhập (ví dụ chỉ đăng ký `AuthMail`), thanh chuyển đổi `TabLine` ở phía trên sẽ không hiển thị.
- Khi đăng ký hoặc đặt lại mật khẩu chỉ có một kênh khả dụng, nhấn vào sẽ đi thẳng đến biểu mẫu tương ứng, bỏ qua trang chọn kênh; với hai kênh trở lên thì hiển thị trang chọn động; không có kênh khả dụng thì ẩn lối vào.
- Khi chưa đăng ký `AuthAccount`, sau khi mở sẽ đi thẳng vào biểu mẫu đăng nhập, không hiển thị nút quay lại danh sách tài khoản.
- Thực thể cách ly độc lập sử dụng `authBind()`, trả về `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog, use]`.

## Trình diễn và công tắc tính năng

Trang trình diễn cung cấp năm công tắc 「Quản lý tài khoản」「Email」「Điện thoại mật khẩu」「SMS」「Đăng nhập bên thứ ba」, gọi `use(...)` theo thời gian thực để chuyển đổi plugin đã đăng ký, dùng để xác nhận thay đổi trên thanh điều hướng, trang chọn kênh đăng ký/đặt lại và danh sách tài khoản.
