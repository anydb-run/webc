# @webc.site/web

Thư viện nguyên thủy thao tác DOM gốc của trình duyệt tối giản, không có chi phí phân tích template ảo và template thời gian chạy.

Tất cả giao diện trong chế độ build [Lynx](https://lynxjs.org/) đều được [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) tự động ánh xạ sang nguyên thủy nút tương đương của [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx).

## Sử dụng

Ví dụ minh họa từ [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js):

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Gắn thanh trạng thái có thao tác sao chép khi nhấp và trả về hàm unmount
const mount = (dom) => {
  const root = $div('Copy'),
    btn = $b('Btn'),
    status = $div('Status')

  $txt(btn, 'Copy URL')
  $txt(status, 'Idle')
  $attr(btn, 'role', 'button')
  $style(root, { display: 'flex', gap: '8px' })
  $add(root, btn, status)
  $add(dom, root)

  const unTap = $on(btn, 'tap', async () => {
    await clipWrite(TEXT)
    $cls(root, 'Copy Done')
    $txt(status, 'Copied')
  })

  return () => {
    unTap()
    root.parentNode?.removeChild(root)
  }
}

export default mount
```

## Giao diện

### Tạo nút

Các hàm sau tạo phần tử thẻ tương ứng, và thiết lập `className` khi `cls` không rỗng:

- `$new(tag, cls)`: Tạo phần tử theo tên thẻ bất kỳ
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)`: Tạo các nút ngữ nghĩa phổ biến
- `$scroll(cls)`: Tạo phần tử container cuộn
- `$root()`: Trả về `document.body`

### Thao tác nút

- `$txt(el, text)`: Đặt `textContent`, khi truyền `null` hoặc `undefined` thì đặt chuỗi rỗng
- `$cls(el, cls)`: Ghi đè `className` của phần tử
- `$attr(el, key, val)`: Ghi giá trị thuộc tính; `val` là `true` thì ghi thuộc tính rỗng, `false`, `null` hoặc `undefined` thì gỡ thuộc tính
- `$style(el, style_obj)`: Hỗ trợ chuỗi style inline hoặc trực tiếp hợp nhất đối tượng style
- `$add(parent, ...child_li)`: Thêm hàng loạt nút con vào cuối
- `$ins(parent, child, ref)`: Chèn nút con trước nút `ref` (khi bỏ `ref` thì thêm vào cuối)
- `$rm(parent, child)`: Gỡ nút con chỉ định khỏi nút cha

### Lắng nghe sự kiện

- `$on(el, evt, fn)`: Gắn listener sự kiện và trả về hàm unbind; để thống nhất đa nền tảng, tên sự kiện `tap` được tự động ánh xạ sang `click` của trình duyệt
- `$esc(fn)`: Lắng nghe phím `Escape` trên sự kiện `keyup` tại `document.body`; nếu focus hiện tại trong `INPUT` hoặc `TEXTAREA` thì thực hiện blur trước, ngược lại kích hoạt `fn()`, và trả về hàm unbind

### css và cssLoad

Nhập từ `@webc.site/web/css.js`, dùng cho đóng gói độc lập và thành phần nhập URL trực tuyến tự động gắn và khử trùng lặp style:

- `css(txt, root = document)`: Khử trùng lặp theo nội dung văn bản trên `root`, ưu tiên tiêm qua `CSSStyleSheet` và `adoptedStyleSheets`, khi không hỗ trợ thì xuống cấp ghi vào nút `<style>`
- `cssLoad(url, doc = document)`: Khử trùng lặp theo URL chuẩn hóa, thêm `<link rel="stylesheet">` vào `document.head`

### clipWrite

Nhập từ `@webc.site/web/clip.js`, gọi `navigator.clipboard.writeText(text)` của trình duyệt để ghi văn bản.

### scrollBind

Nhập từ `@webc.site/web/scroll.js`:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: Gắn thanh cuộn ảo `bar` / cần kéo `si` (kéo khi hover) trên `view` và `inner`, tự động đồng bộ kích thước qua `ResizeObserver` và microtask, trả về tuple điều khiển `[sync, unmount]`.
