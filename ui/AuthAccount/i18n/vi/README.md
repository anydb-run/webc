# Plugin quản lý đa tài khoản

Plugin độc lập phục vụ [Auth](../Auth/), cung cấp danh sách tài khoản và chuyển đổi; khi chưa đăng ký sẽ không tải [ManageList](../ManageList/), [Avatar](../Avatar/), [Pop](../Pop/) và [Scroll](../Scroll/).

## Cách sử dụng

```js
import { use } from './ui/user/_.js'
import authAccount from './ui/AuthAccount/_.js'

const off = use(authAccount(renderAvatar))
```

- Tham số tùy chọn `renderAvatar(dom, avatar)` dùng để tùy chỉnh cách render ảnh đại diện; nếu bỏ qua thì mặc định dùng [Avatar](../Avatar/).
- Hành động đăng nhập lại các tài khoản đã đăng xuất trong danh sách được quyết định động dựa trên kênh và plugin bên thứ ba hiện đang đăng ký.
- Khi chưa đăng ký plugin này, `Auth` sẽ vào thẳng biểu mẫu đăng nhập, không hiển thị danh sách tài khoản và nút quay lại danh sách.
