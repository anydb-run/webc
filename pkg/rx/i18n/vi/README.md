# @webc.site/rx

Thư viện nguyên ngữ phản ứng nhẹ dành cho component hàm, dựa trên việc trả về mảng thay vì thực thể lớp.

Cung cấp container trạng thái có thể thay đổi `val`, giá trị suy dẫn từ nhiều nguồn `calc` và liên kết hiệu ứng phụ `bind`, toàn bộ gói chỉ 30 dòng và không có phụ thuộc bên ngoài.

## Cách sử dụng

Ví dụ tham khảo từ [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rx/examples/basic.js):

```js
import { bind, calc, val } from '@webc.site/rx'

// Tạo giá trị phản ứng [hàm đọc, hàm ghi, hàm đăng ký] và giá trị tính toán suy dẫn
const [count, countSet, countSub] = val(1),
  [doubled, stopCalc, doubledSub] = calc(
    [[count, countSet, countSub]],
    (n) => n * 2
  ),
  unBind = bind([doubled, stopCalc, doubledSub], (v) =>
    console.log('doubled:', v)
  )

// Cập nhật trạng thái nguồn, tự động kích hoạt tính toán lại các giá trị suy dẫn và callback đã liên kết
countSet(3)

// Dọn dẹp liên kết hiệu ứng phụ và các listener suy dẫn
unBind()
stopCalc()
```

## Giao diện

### val

`val(init)` tạo một container trạng thái và trả về bộ ba `[get, set, sub]`:

- `get()`: đọc giá trị trạng thái hiện tại
- `set(next)`: so sánh bằng `Object.is` để tránh cập nhật trùng lặp; khi giá trị thay đổi, thông báo cho tất cả người đăng ký và trả về giá trị mới
- `sub(fn)`: đăng ký callback thay đổi `fn(cur)`, trả về hàm hủy đăng ký `() => boolean`

### calc

`calc(dep_li, fn)` suy dẫn giá trị phản ứng chỉ đọc dựa trên mảng nguồn phụ thuộc, trả về bộ ba `[get, stop, sub]`:

- `dep_li`: danh sách trạng thái phụ thuộc, mỗi mục là một nguồn phản ứng có định dạng `[get, ..., sub]`
- `fn(...values)`: hàm thuần túy nhận giá trị hiện tại của từng phụ thuộc và tính toán kết quả suy dẫn
- `stop()`: hủy đăng ký tất cả các phụ thuộc cấp trên một lần, có thể gọi khi component bị gỡ bỏ

### bind

`bind(src, fn)` ngay lập tức gọi `fn(src[0]())` một lần với giá trị hiện tại, sau đó đăng ký theo dõi các thay đổi tiếp theo.

Trả về hàm hủy đăng ký, có thể kết hợp trực tiếp với quy trình dọn dẹp `unmount()` của component.
