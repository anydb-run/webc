# Khi RPC yêu cầu đăng nhập, tự động mở hộp thoại đăng nhập

Chạy `webc add Auth.hix` để cài đặt [Auth](https://webc.site/zh/ui/Auth) và bộ thích ứng RPC. Khi toàn trang đã gọi [init(url) của api](https://webc.site/zh/ui/api), chỉ cần khởi tạo quản lý tài khoản và chọn phương thức đăng nhập, không cần liên kết lại hộp thoại bật lên.

## Kết nối riêng lẻ

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## Giá trị trả về của giao diện tài khoản

Bộ thích ứng sử dụng trực tiếp [giao diện tài khoản của Auth](https://webc.site/zh/ui/Auth). Khi tích hợp RPC được tạo ra, dưới đây là kết quả sau khi mỗi hàm thực hiện thành công.

- `accountLi()` trả về mảng `[uid, name, state, method, account?, avatar?]`, danh sách trống trả về `[]`. `method` của tài khoản bên thứ ba là ID nền tảng, tên nền tảng được dịch bởi frontend. `avatar` tùy chọn là địa chỉ ảnh đại diện.
- `loginEmail(email, password)` và `switchAccount(uid)` trả về `[uid, name]`. Đăng nhập bằng mật khẩu điện thoại, tin nhắn và tài khoản bên thứ ba cũng dùng định dạng này.
- `signout(uid)`, `signoutAll()` và `forget(uid)` trả về `ACCEPTED` (1). Thao tác bị từ chối trả về `REJECTED` (0), tài khoản chưa đăng ký khi đăng nhập trả về `NOT_REGISTERED` (-1). Yêu cầu gặp lỗi sẽ ném ngoại lệ trực tiếp.

## Hộp thoại đăng nhập và yêu cầu gốc

- `authHix()` liên kết `authDialog` với RPC. Khi tùy chỉnh hộp thoại, gọi `init(dialog)`, cả hai cách đều trả về hàm hủy đăng ký.
- `dialog()` trả về `[result, close]`. Khi đăng nhập thành công, `await result` nhận được `[uid, name]`, khi đóng nhận được `false`. `close()` chỉ đóng giao diện, phiên đăng nhập đã gửi vẫn tiếp tục thực thi.
- Khi nhận `NeedSignin`, các yêu cầu song song dùng chung một hộp thoại. Mỗi yêu cầu vẫn thất bại với trạng thái ban đầu, sau khi đăng nhập thành công, nghiệp vụ sẽ quyết định có thử lại hay không. Khi chưa khởi tạo quản lý tài khoản, hộp thoại không hiển thị.
- Khi chuyển đổi trang, gọi `offDialog()` để đóng hộp thoại và hủy liên kết, sau đó gọi `offEmail()`, `offAccounts()` và `offRpc()` để giải phóng các cấu hình khác.
