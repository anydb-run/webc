# Thư viện nguyên thủy Web DOM gốc tối giản

Bộ công cụ thao tác DOM gốc trên trình duyệt, gắn sự kiện và dọn dẹp lũy đẳng không phụ thuộc bên thứ ba, thay thế mã mẫu viết tay và tương thích với kiểm thử DOM không giao diện.

## Các điểm chính khi tích hợp

Sau khi tạo nút, dùng `$on` để lưu hàm hủy liên kết của mỗi sự kiện. Dùng `$un(un_li, onDone)` để tổng hợp chúng thành một hàm gỡ cài đặt; khi thực thi, các hàm được giải phóng theo thứ tự ngược lại, sau đó gọi `onDone`. Khi cần thay thế chế độ xem cục bộ, `$unClear(un_li)` chỉ làm trống danh sách hiện tại, sau đó vẫn có thể tiếp tục thu thập.

## Ví dụ sử dụng

```js
import { $add, $btn, $div, $on, $txt, $unRoot } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Xác nhận')
$add(box, btn)
$add(dom, box)

const unmount = $unRoot(box, [$on(btn, 'tap', () => {})])
```

## Giao diện xuất ra

- Tạo nút: `$new(tag, cls)`, `$svg(tag)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (tự động đặt `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Đọc ghi nút: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$one(root, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Thao tác cây: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(el)`, `$clear(el)`, `$root()`
- Sự kiện và dọn dẹp: `$on(el, evt, fn, opt)` (hỗ trợ ánh xạ `tap -> click` và lắng nghe cuộn thụ động), `$hub(target, evt, fn)` (dựa trên `WeakMap + Set` chia sẻ một trình lắng nghe gốc duy nhất theo sự kiện mục tiêu và tự động gỡ liên kết khi về không), `$esc(fn)`, `un = $un(un_li, onDone)`
- `$unRoot(root, un_li = [])` trả về hàm gỡ cài đặt có thể gọi lặp lại. Lần gỡ đầu tiên sẽ thực thi các hàm dọn dẹp theo thứ tự ngược trước, sau đó mới xóa nút gốc.
- `$trimChildren(el, count)` giữ lại `count` phần tử con đầu tiên và xóa các phần tử thừa ở cuối. Sau khi cập nhật danh sách, có thể tái sử dụng các nút hiện có.
- `$onEsc(el, close, enabled?)` ngăn lan truyền sự kiện và gọi `close()` khi phím Esc được thả; bỏ qua trong quá trình ghép chữ của bộ gõ. Khi truyền vào hàm điều kiện, chỉ xử lý nếu `enabled()` trả về true, các trường hợp khác để lớp ngoài tiếp tục phản hồi. Trả về hàm hủy liên kết.
- Nhập mặc định `resizeBind` từ `dom/resize.js`. `resizeBind(resize, ...el_li)` dùng cùng một `ResizeObserver` để theo dõi nhiều nút, trả về hàm ngắt kết nối theo dõi.
- Import có tên `watchLayout` từ `dom/resize.js`. `watchLayout(onChange, ...el_li)` đồng thời lắng nghe sự thay đổi kích thước phần tử và sự kiện tải xong của `document.fonts`, trả về hàm dọn dẹp idempotent.
- Import có tên `onDetach` và `onLeave` từ `dom/detach.js`. `onDetach(el, onRemove)` gọi lại một lần khi node đã gắn vào thoát khỏi tài liệu thông qua `MutationObserver` lazy-load dùng chung; `onLeave(el, onRemove)` gộp việc tháo node và sự kiện `pagehide` của trang không thuộc BFCache, đảm bảo chỉ kích hoạt một lần.

## Cuộn, chờ và đóng theo tầng

- Nhập mặc định `pointOn` từ `dom/point.js`. `pointOn(document, fn)` đăng ký theo dõi di chuyển con trỏ toàn trang. Truyền vào một phần tử thay vì `document` sẽ chỉ nhận di chuyển trên phần tử đó và các nút con của nó. Toàn trang dùng chung cùng một nguồn nhập. Khi hỗ trợ cập nhật con trỏ gốc, chỉ lắng nghe một lần; các môi trường khác do lớp dùng chung thống nhất chuyển đổi nhập chuột và cảm ứng. Hàm callback đọc cùng một bộ tọa độ, số con trỏ, loại và phần tử đích. Hàm được trả về khi gọi dùng để hủy đăng ký; khi người đăng ký cuối cùng rời đi thì ngắt kết nối bộ lắng nghe.
- `$lang(el)` đọc thẻ ngôn ngữ của chính nó hoặc thẻ tổ tiên gần nhất. Trả về `undefined` nếu không có khai báo hoặc thẻ để trống, phù hợp để truyền cho bộ phân từ.
- `$pointX(rect, event, width = 1)` và `$pointY(rect, event, height = 1)` sử dụng trực tiếp hình chữ nhật đã đo, chỉ trả về tọa độ ngang hoặc dọc mà không đọc lại bố cục.
- `$point(el, event, width = 1, height = 1)` đổi vị trí con trỏ thành `[x, y]` trong phần tử. Mặc định trả về vị trí tương đối; truyền chiều rộng và chiều cao ảnh gốc để lấy tọa độ ảnh. Giữ nguyên số thập phân và giá trị vượt giới hạn để tiện tính toán liên tục khi kéo.
- `$motionReduce()` trả về đối tượng truy vấn phương tiện cho tùy chọn "giảm hiệu ứng động" của hệ thống. Đọc `.matches` để lấy cài đặt hiện tại, lắng nghe `change` để phản hồi khi thay đổi. Nếu môi trường thiếu `matchMedia`, trả về `undefined`.
- `$reveal(view, item, block = 'nearest')` chỉ cuộn container dọc được chỉ định để đưa tùy chọn hiện tại vào vùng hiển thị. Truyền `'center'` để căn giữa tùy chọn. Phù hợp cho menu, kết quả tìm kiếm và danh sách thả.
- `$busy(el, active)` thiết lập hoặc xóa `aria-busy`. `$loadBox(host, target?)` thêm hiệu ứng chờ [Load](https://webc.site/zh/ui/Load) vào bên trong phần tử chủ, trả về nút giữ chỗ. Mặc định đánh dấu nút giữ chỗ là đang bận; khi truyền `target` thì chuyển sang đánh dấu container đó. Khi tải xong, xóa nút giữ chỗ và dùng `$busy(target, false)` để xóa trạng thái của container bên ngoài.
- `$loadWait(task, signal)` hiển thị `Load` nổi khi chờ mô-đun hộp thoại, và trả về kết quả của tác vụ gốc. Trước khi dùng, hãy nhập `../Load/_.js`. Xóa hiệu ứng khi tác vụ kết thúc hoặc nhận được tín hiệu hủy. Việc nhập động vẫn sẽ hoàn tất; trước khi gắn kết, nên kiểm tra `signal.aborted`.
- Nhập mặc định `layerBind` từ `dom/layer.js`. Khi lớp nổi mở, gọi `layerBind(mask, close)`; khi đóng hoặc gỡ cài đặt, thực thi hàm dọn dẹp được trả về. [Box](https://webc.site/zh/ui/Box) và [Side](https://webc.site/zh/ui/Side) dùng chung thứ tự đóng; mỗi lần nhấn Esc chỉ xử lý lớp nổi mở gần nhất. Bỏ qua `close` để khóa lớp đó, tránh vô tình đóng các lớp bên dưới.
