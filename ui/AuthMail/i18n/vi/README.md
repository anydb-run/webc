# Plugin đăng nhập và đăng ký qua email

Plugin kênh email độc lập dành cho [Auth](../Auth/), tiêm theo nhu cầu các tính năng đăng nhập bằng mật khẩu email, gửi mã xác minh, đặt lại mật khẩu và callback đăng ký.

## Cách sử dụng

```js
import { use } from './ui/user/_.js'
import authMail from './ui/AuthMail/_.js'

const off = use(authMail(loginEmail, sendEmail, resetEmail, signupEmail))
```

- Các tham số được truyền theo vị trí: `(login, send?, reset?, signup?)`.
- Khi bỏ qua `send` hoặc `signup`, cổng đăng ký sẽ bị ẩn; khi bỏ qua `login`, `send` hoặc `reset`, cổng đặt lại mật khẩu sẽ bị ẩn.
- Thành phần ô nhập email [Input](../Input/) chỉ được tải theo yêu cầu qua `import` động khi biểu mẫu email được mở.
- Gọi `off()` để hủy đăng ký plugin này bất kỳ lúc nào, giao diện Auth sẽ cập nhật thời gian thực thanh điều hướng cùng các cổng đăng ký/đặt lại mật khẩu.
