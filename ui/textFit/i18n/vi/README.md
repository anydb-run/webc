# Tự động điều chỉnh cỡ chữ văn bản

Dùng canvas ngoài màn hình để đo và thuật toán lập trình động để ngắt dòng, tự động tính toán cỡ chữ cân bằng nhất và khớp với độ rộng container mà không gây reflow DOM.

## Điểm tích hợp chính

Mặc định xuất `textFit(el, min_size = 16, max_size = 26, prop = '', max_lines = 4)`. Trả về `[sync, stop]`. Khi truyền `prop`, ghi vào biến CSS chỉ định (ví dụ `'--hero-size'`); khi bỏ qua thì ghi trực tiếp vào `fontSize`.

Thành phần ngay khi được gắn sẽ tính toán một lần, đồng thời tái sử dụng `watchLayout` trong `dom/resize.js` để cùng lúc theo dõi `ResizeObserver`, `document.fonts.ready` và `loadingdone`; sau khi chuyển văn bản hoặc ngôn ngữ, gọi `sync()` để làm mới. Khi nội dung trống hoặc chiều rộng container là `0` thì bỏ qua cập nhật. Gọi `stop()` sẽ ngắt các bộ theo dõi và xóa style inline hoặc biến đã ghi.

Lộ nhập thuật toán thuần `ui/textFit/fit.js` không phụ thuộc DOM, có thể import riêng và tái sử dụng trong giai đoạn test hoặc build.

## Ví dụ sử dụng

```js
const [sync, stop] = textFit(brief_el, 16, 26, '--hero-size')
// Gọi thủ công khi văn bản thay đổi
sync()
// Dọn dẹp khi unmount
stop()
```

## Tham số và giá trị trả về

- `el`: Phần tử văn bản cần tự động điều chỉnh cỡ chữ
- `min_size = 16`: Cỡ chữ tối thiểu (px)
- `max_size = 26`: Cỡ chữ tối đa (px)
- `prop = ''`: Tên biến CSS đích, nếu trống thì ghi vào `el.style.fontSize`
- `max_lines = 4`: Số dòng tối đa cho phép
- Trả về `[sync, stop]`: hàm tính lại thủ công và hàm dọn dẹp idempotent
