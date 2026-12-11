# Bộ chọn thả xuống kiểu kính lỏng

Điều khiển bộ chọn thả xuống dạng kính mờ nổi được tùy chỉnh bằng hàm thuần, hỗ trợ cập nhật động nội dung tùy chọn trong thời gian chạy, chuyển đổi bằng phím mũi tên trên bàn phím và đóng khi nhấp chuột bên ngoài.

## Ví dụ sử dụng

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  ['bun', 'npx', 'deno'],
  'bun',
  (val) => console.log(val)
)
```

## Tham số và giá trị trả về

- `dom`: Nút chủ để gắn vào
- `opt_li`: Danh sách tùy chọn, hỗ trợ mảng chuỗi hoặc mảng hai chiều `[value, label]`
- `val`: Giá trị được chọn mặc định
- `onChange(val)`: Hàm callback khi tùy chọn thay đổi
- Trả về `{ setVal, getVal, setOpts, unmount }`: hàm thiết lập giá trị, lấy giá trị, làm mới động tùy chọn và hàm dọn dẹp khi hủy bỏ
