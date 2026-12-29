# Plugin đăng nhập bằng điện thoại và tin nhắn

Plugin kênh điện thoại độc lập dành cho [Auth](../Auth/), tiêm đăng nhập bằng tin nhắn, đăng nhập bằng mật khẩu điện thoại, gửi mã xác minh, đặt lại mật khẩu và callback đăng ký khi cần.

## Cách sử dụng

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- Các tham số được truyền theo vị trí: `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`.
- Khi bật đồng thời đăng nhập bằng mật khẩu điện thoại và đăng nhập bằng tin nhắn, tab phía trên sẽ tải động [DropChoice](../DropChoice/) để chuyển đổi giữa các phương thức con khi cần.
- Khi chỉ bật một trong hai phương thức, `DropChoice` sẽ không được tải.
- [InputPhone](../InputPhone/) chỉ được tải theo yêu cầu thông qua `import` động khi mở biểu mẫu điện thoại.
