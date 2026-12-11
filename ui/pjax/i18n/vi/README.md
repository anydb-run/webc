# Chuyển đổi mềm trang SSG không làm mới và vòng đời cô lập

Công cụ PJAX tăng cường lũy tiến dựa trên `ui/link` và Fetch + DOMParser (chỉ áp dụng cho Web): tự động lấy HTML đích cùng nguồn, đồng bộ kiểu đầu trang và tập lệnh mô-đun theo yêu cầu, gỡ cô lập trang cũ và gắn cô lập trang mới.

## Ví dụ sử dụng

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Giao diện xuất và hằng số cấu hình

- `pjaxInit(conf_li)`: truyền cấu hình theo dạng `[[PJAX_XXX, val], ...]` (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`), trả về `[go, unmount]`
- `pjaxHook(key, mountFn)`: đăng ký lũy đẳng hàm gọi lại gắn cô lập trang trên nhiều Bundle lối vào `mountFn(main, url, path, hash) => unmount`
- `pjaxGo(url)`: kích hoạt chuyển đổi không làm mới nội bộ bằng lập trình
