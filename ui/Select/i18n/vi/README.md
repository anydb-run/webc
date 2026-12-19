# Bộ chọn thả xuống kiểu kính lỏng

Điều khiển bộ chọn thả xuống dạng kính mờ nổi được tùy chỉnh bằng hàm thuần, hỗ trợ cập nhật động nội dung tùy chọn trong thời gian chạy, chuyển đổi bằng phím mũi tên trên bàn phím và đóng khi nhấp chuột bên ngoài.

## Các điểm chính về tích hợp

Dùng `[value, label, meta?]` để biểu diễn một mục. Sau khi người dùng chọn, sẽ kích hoạt `onChange(value)`. Khi chương trình gọi `setVal(value)`, mặc định cập nhật im lặng; khi cần thông báo đồng bộ thì truyền `setVal(value, true)`. `init(opt_li, val?)` cập nhật đồng bộ các tùy chọn và giá trị được chọn; khi bỏ qua giá trị thì giữ lại lựa chọn vẫn hợp lệ, nếu không thì chọn mục đầu tiên; khi gỡ bỏ gọi `unmount()`.

## Ví dụ sử dụng

```js
const { init, setVal, getVal, unmount } = Select(host, onChange)
init([
  ['bun', 'bun'],
  ['npx', 'npx'],
  ['deno', 'deno']
], 'bun')
```

## Tham số và giá trị trả về

- `dom`: Nút chủ để gắn vào
- `opt_li`: danh sách tuple tùy chọn `[[value, label, meta?], ...]`, `meta` là văn bản phụ trợ mờ ở bên phải, ví dụ số chương, dùng chữ số có chiều rộng cố định
- `val`: Giá trị được chọn mặc định
- Nút tùy chọn mang `data-val` (giá trị), `.OptTxt` (văn bản) và tùy chọn `.OptMeta` (văn bản phụ trợ), tiện để hydrate lại theo DOM sau khi nhân bản
- `onChange(val)`: Hàm callback khi tùy chọn thay đổi
- `Select(dom, onChange?)` trả về `{ init, setVal, getVal, unmount }`. `getVal()` đọc giá trị hiện tại, `init` không kích hoạt `onChange`.
