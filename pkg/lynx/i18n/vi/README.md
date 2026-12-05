# @webc.site/lynx

Không có React, [Lynx](https://lynxjs.org/) là thư viện đóng gói Element PAPI ở tầng dưới và cầu nối đa ngôn ngữ đa luồng.

Cung cấp các nguyên ngữ node có chữ ký tương thích với [@webc.site/web](https://www.npmjs.com/package/@webc.site/web), giúp cùng một mã nguồn component có thể biên dịch trực tiếp thành `main.lynx.bundle` mà không cần lớp chạy framework.

## Sử dụng

Minh họa đến từ [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js):

```js
import {
  $add,
  $b,
  $cls,
  $div,
  $on,
  $txt,
  eventDispatch
} from '@webc.site/lynx'
import { pageInit, renderFlagSet } from '@webc.site/lynx/page.js'

// Gắn chế độ xem bộ đếm đa nền tảng vào nút gốc của trang Lynx
const mount = (page) => {
  let count = 0
  const box = $div('Counter'),
    btn = $b('Btn'),
    label = $div('Label')

  $txt(btn, 'Add')
  $txt(label, 'Count: 0')
  $add(box, btn, label)
  $add(page, box)

  const unTap = $on(btn, 'tap', () => {
    ++count
    $cls(box, 'Counter Active')
    $txt(label, 'Count: ' + count)
  })

  return () => {
    unTap()
  }
}

export default mount
```

Khi luồng chính và luồng nền khởi chạy, có thể lần lượt kết nối `mtsI18nBind`, `btsI18nBind` và `eventDispatch` để hoàn tất quá trình kết xuất và tải dữ liệu theo yêu cầu:

```js
globalThis.__webcEvent = eventDispatch
```

## Giao diện

### Nguyên ngữ về nút và sự kiện

Mặc định xuất ra tập hợp nguyên ngữ khớp với chữ ký của phía Web:

- Tạo nút: `$new`, `$div`, `$b`, `$span`, `$a` (ánh xạ tới `__CreateView` / `__CreateText` / `__CreateElement`), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) và `$root()`
- Cập nhật nút: `$txt(el, text)` (bên trong duy trì `__CreateText` và `__CreateRawText` bằng `WeakMap`, sau đó hợp nhất vào lượt làm mới vi tác vụ), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Cơ chế sự kiện: `$on(el, evt, fn)` dựa trên token và tập hợp hàm callback để đa hợp `__AddEvent` (ánh xạ `click` thành `tap`); `eventDispatch(token, evt_data)` được cổng vào toàn cục chuyển tiếp để kích hoạt các callback đã đăng ký
- `$esc()` trả về hàm hủy liên kết không thực hiện thao tác, giúp nghiệp vụ có thể gọi một cách không điều kiện

### Vòng đời và làm mới trang

Import từ `@webc.site/lynx/page.js`:

- `pageInit(page)`: Ghi lại nút gốc của trang `PAGE` và định danh `__GetElementUniqueID`
- `renderFlagSet(flag)`: Đánh dấu có đang trong giai đoạn render đồng bộ khung hình đầu tiên hay không, trong giai đoạn này sẽ không xếp hàng thêm các microtask để làm mới
- `flushSchedule()` / `flushNow()`: Hợp nhất nhiều thay đổi nguyên ngữ DOM thông qua microtask, thống nhất gọi `__FlushElementTree`

### Cầu nối gói ngôn ngữ hai luồng

Import từ `@webc.site/lynx/bridge.js` (các hằng số `MSG_I18N_LOAD`, `MSG_I18N_DATA` được định nghĩa trong `const.js`):

- `mtsI18nBind(onMessage, i18nApply)`: Nghe sự kiện `webc:i18n:data` ở luồng chính, sau khi nhận được gói ngôn ngữ sẽ ghi vào bộ nhớ đệm thời gian chạy và kích hoạt làm mới trang
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: Nghe sự kiện `webc:i18n:load` ở luồng nền, yêu cầu gói JSON cô đọng của ngôn ngữ tương ứng theo `lang_map` và gửi trả về luồng chính

### clipWrite

Import từ `@webc.site/lynx/clip.js`, thông qua `globalThis.NativeModules?.bridge?.send('clipboard:write', text)` để ghi nội dung vào clipboard của host.

### scrollBind

Import từ `@webc.site/lynx/scroll.js`:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: Thiết lập hướng cuộn của `scroll-view` và ẩn thanh cuộn hệ thống, nghe các sự kiện `scroll` và `contentsizechanged` để đồng bộ vị trí cũng như độ trong suốt của thanh trượt, trả về `[sync, unmount]`.
