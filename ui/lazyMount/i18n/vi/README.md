# Nạp mô-đun bất đồng bộ và bộ tải thử lại

Ngay khi tải sẽ hiển thị [Load](../Load/), nếu thất bại sẽ hiển thị nút thử lại. Sau khi gỡ cài đặt, các kết quả đến muộn sẽ bị bỏ qua.

## Các điểm chính khi tích hợp

Các tham số bắt buộc là host và `loader(signal)`. Bộ tải trả về một module, hàm mặc định của module nhận host và có thể trả về hàm gỡ cài đặt. `onReady()` tùy chọn sẽ được thực thi sau khi tải thành công hoặc sau khi hiển thị nút thử lại. `errTextGet()` cung cấp nội dung cho nút thử lại. Sau khi gọi hàm gỡ cài đặt, các module đến muộn sẽ không được gắn nữa.

## Ví dụ sử dụng

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Nạp thất bại, nhấp để thử lại'
)
```

## Tham số và giá trị trả về

- `host`: nút chứa để nạp
- `loader`: hàm nạp mô-đun trả về Promise `() => import(...)`, cần xuất mặc định `(dom) => unmount`
- `onReady`: hàm gọi lại tùy chọn khi hoàn tất (kích hoạt sau khi nạp thành công hoặc hiển thị nút thử lại)
- `errTextGet`: hàm tùy chọn để lấy văn bản lỗi `() => string`
- Trả về hàm dọn dẹp `unmount()`, hủy các lần nạp chưa hoàn tất và gỡ bỏ các chế độ xem con đã được nạp

## Tải đồng thời module và dữ liệu

`lazyView(host, load, render, failed?, onReady?, target?)` hiển thị trạng thái chờ trong một container chuyên dụng. Mỗi lần thử đều truyền một `AbortSignal` mới vào `load`. Sau khi thành công, `render(result)` được gọi và có thể trả về hàm dọn dẹp. Nếu cần tùy chỉnh nút thử lại, hãy truyền `failed(button, host)`. `target` chỉ định nút cần đánh dấu trạng thái bận.

Gọi `lazyDialog(card, load, render, failed?)` trong callback render của [Box](../Box/), hộp thoại sẽ nhận focus ngay lập tức và được đánh dấu `aria-busy`. Giao hàm dọn dẹp được trả về cho hộp thoại để hủy yêu cầu khi đóng.

```js
const close = Box((card) =>
  lazyDialog(
    card,
    (signal) => Promise.all([import('./detail.js'), readDetail(signal)]),
    ([{ default: detail }, data]) => detail(card, data)
  )
)
```

## Gắn kết theo nhu cầu vào nội dung hiện có

`lazyCached(host, un_li, [load, peek], render)` dùng kết hợp với [preload](../preload/). Khi đã có bộ nhớ đệm thì render đồng bộ, còn ở lần tải đầu tiên sẽ hiển thị tiến độ trong một node tạm. Sau khi tải thất bại, nhấn thử lại sẽ gọi lại hàm tải. Đặt hàm dọn dẹp của view con vào cùng một `un_li` để giải phóng cùng lúc khi rời trang. Khi không cần đọc bộ nhớ đệm một cách đồng bộ, có thể dùng trực tiếp `lazySlot(host, un_li, load, render)`.

## Tải song song

`lazyGroup(host, un_li, load_li, render)` gọi đồng thời các hàm tải, dùng chung một thông báo tải. Khi tất cả kết quả đã sẵn sàng, `render` nhận mảng kết quả theo thứ tự ban đầu. Nếu các hàm tải đều trả về đồng bộ thì render trực tiếp. Khi một mục thất bại, có thể thử lại cả nhóm; kết hợp với [loadCached](../preload/) để tái sử dụng các kết quả đã thành công. Sau khi hủy tải, các kết quả đến muộn sẽ bị bỏ qua.

`lazyCached` và `lazySlot` có tham số tùy chọn cuối cùng là `progress`, mặc định là `true`. Với nội dung bổ sung không ảnh hưởng đến thao tác chính, có thể truyền `false` để bỏ qua thông báo tải; khi thất bại vẫn hiển thị nút thử lại.
