# Bộ chọn thả xuống native gọn nhẹ

Thành phần thả xuống gọn nhẹ sử dụng `select` native trong suốt phủ lên nhãn phong cách kính trung tính, cân bằng trải nghiệm bật lên native trên máy tính để bàn và thiết bị di động.

## Ví dụ sử dụng

```js
const [setVal, getVal, unmount] = Select(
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
- Trả về `[setVal, getVal, unmount]`: Các hàm đặt giá trị, lấy giá trị và dọn dẹp khi unmount.
