# Plugin đăng nhập ủy quyền của bên thứ ba

Plugin đăng nhập tài khoản bên thứ ba độc lập dành cho [Auth](../Auth/), tiêm callback ủy quyền và danh sách nền tảng theo yêu cầu, đồng thời tải động [DropBar](../DropBar/) khi mở biểu mẫu đăng nhập.

## Cách sử dụng

```js
import { use } from './ui/user/_.js'
import authOauth from './ui/AuthOauth/_.js'
import PROVIDER_LI from './ui/AuthOauth/provider_li.js'

const off = use(authOauth(authorize, PROVIDER_LI))
```

- Các tham số được truyền theo vị trí: `(authorize, provider_li)`.
- Định dạng mỗi mục là `[Tên hiển thị, Tên lớp CSS, ID số nền tảng]`, ID cần tránh từ `1` đến `8`.
- `provider_li.js` tích hợp sẵn chín nền tảng thường dùng cùng kiểu biểu tượng tương ứng; khi tùy chỉnh nền tảng, có thể không cần nhập tệp này.
