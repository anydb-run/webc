# Chặn không làm mới trong site và mở liên kết ngoài trong cửa sổ mới

Công cụ phân loại và chặn nhấp liên kết bằng JS thuần cho trình duyệt, liên kết HTML cùng nguồn được router hoặc PJAX tiếp quản không làm mới, liên kết ngoài tự động mở trong cửa sổ mới (chỉ áp dụng cho Web).

## Ví dụ sử dụng

```js
import { linkBind } from './ui/link/_.js'

const un_link = linkBind(document, (url, same_doc, hash) => {
  if (same_doc) return
  pjaxGo(url)
})
```

## Giao diện xuất

- `selfLink(a, e, skip_li)`: liên kết HTML cùng nguồn chặn chuyển hướng mặc định và trả về `[url, same_doc, hash]` (liên kết ngoài tự động bổ sung `target="_blank"` và `rel="noopener noreferrer"` rồi trả về `null`)
- `linkBind(root, onNav, skip_li)`: đại diện sự kiện `click` trên container, chữ ký callback là `(url, same_doc, hash, link)`, trả về hàm gỡ bỏ sự kiện
- `DEFAULT_SKIP_LI`: danh sách tiền tố tài nguyên tĩnh mặc định được bỏ qua (`/static/`, `/ls/`, `/font/`, v.v.)
