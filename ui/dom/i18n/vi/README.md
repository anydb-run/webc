# Thư viện nguyên thủy Web DOM gốc tối giản

Bộ công cụ thao tác DOM gốc trên trình duyệt, gắn sự kiện và dọn dẹp lũy đẳng không phụ thuộc bên thứ ba, thay thế mã mẫu viết tay và tương thích với kiểm thử DOM không giao diện.

## Ví dụ sử dụng

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Xác nhận')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## Giao diện xuất ra

- Tạo nút: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (tự động đặt `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Đọc ghi nút: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Thao tác cây: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- Sự kiện và dọn dẹp: `$on(el, evt, fn, opt)` (hỗ trợ ánh xạ `tap -> click` và lắng nghe cuộn thụ động), `$hub(target, evt, fn)` (dựa trên `WeakMap + Set` chia sẻ một trình lắng nghe gốc duy nhất theo sự kiện mục tiêu và tự động gỡ liên kết khi về không), `$esc(fn)`, `un = $un(un_li, onDone)`
