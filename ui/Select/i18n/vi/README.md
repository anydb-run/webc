# Bộ chọn thả xuống kiểu kính lỏng

Điều khiển bộ chọn thả xuống dạng kính mờ nổi được tùy chỉnh bằng hàm thuần, hỗ trợ cập nhật động nội dung tùy chọn trong thời gian chạy, chuyển đổi bằng phím mũi tên trên bàn phím và đóng khi nhấp chuột bên ngoài.

## Ví dụ sử dụng

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  [
    ['bun', 'bun'],
    ['npx', 'npx'],
    ['deno', 'deno']
  ],
  'bun',
  (val) => console.log(val)
)
```

## Tham số và giá trị trả về

- `dom`: Nút chủ để gắn vào
- `opt_li`: danh sách tuple tùy chọn `[[value, label, meta?], ...]`, `meta` là văn bản phụ trợ mờ ở bên phải, ví dụ số chương, dùng chữ số có chiều rộng cố định
- `val`: Giá trị được chọn mặc định
- Nút tùy chọn mang `data-val` (giá trị), `.OptTxt` (văn bản) và tùy chọn `.OptMeta` (văn bản phụ trợ), tiện để hydrate lại theo DOM sau khi nhân bản
- `onChange(val)`: Hàm callback khi tùy chọn thay đổi
- Trả về `{ setVal, getVal, setOpts, unmount }`: hàm thiết lập giá trị, lấy giá trị, làm mới động tùy chọn và hàm dọn dẹp khi hủy bỏ
