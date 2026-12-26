# Chặn không làm mới trong site và mở liên kết ngoài trong cửa sổ mới

Công cụ phân loại liên kết và chặn nhấp chuột bằng JS thuần túy dành cho trình duyệt, liên kết HTML cùng nguồn sẽ được router xử lý, liên kết ngoài tự động mở trong cửa sổ mới (chỉ áp dụng cho Web).

## Các điểm chính khi tích hợp

Khi trong container có nhiều liên kết động, chỉ cần bind `linkBind(root, onNav)` một lần. `onNav` nhận địa chỉ đích, liệu có phải cùng trang hay không, anchor và liên kết gốc. Các trang đã được [Router](https://webc.site/zh/ui/router) xử lý thì không cần bind lại. Khi gỡ bỏ container, hãy thực thi hàm unbind được trả về.

## Ví dụ sử dụng

```js
import { linkBind } from './ui/link/_.js'

const bindLinks = (root, navigate) =>
  linkBind(root, (url, same_doc, hash) => {
    if (same_doc) location.hash = hash
    else navigate(url)
  })
```

## Giao diện xuất

- `selfLink(a, e, skip_li?, local?)`: Ngăn chặn hành vi chuyển hướng mặc định của các liên kết HTML cùng nguồn và trả về `[url, same_doc, hash]` (liên kết ngoài sẽ tự động được thêm `target="_blank"` và `rel="noopener noreferrer"`, đồng thời trả về `null`)
- `linkBind(root, onNav, skip_li?, local?)`: Proxy sự kiện `click` trên container, chữ ký callback là `(url, same_doc, hash, link)`, trả về hàm gỡ bỏ.
- `DEFAULT_SKIP_LI`: danh sách tiền tố tài nguyên tĩnh mặc định được bỏ qua (`/static/`, `/ls/`, `/font/`, v.v.)
- `local` mặc định là `false`. Khi xem trước tệp cục bộ, truyền `true` để chặn các liên kết đến đường dẫn gốc và anchor cùng giao thức.
