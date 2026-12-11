# Thành phần chuyển tab (hỗ trợ góc lõm liền mạch và lưu trạng thái)

Thành phần thanh tab đa nền tảng, hỗ trợ chuyển đổi điều hướng thuần, tab động dạng hàm và chế độ xem tab góc lõm liền mạch với panel nội dung。

## Ví dụ sử dụng

```js
const [setVal, setLabels, unmount] = Tab(
  container,
  [
    ['bun', 'bun', (panel) => $txt(panel, 'bun x @webc.site/cli add Copy')],
    ['npx', 'npx', (panel) => $txt(panel, 'npx @webc.site/cli add Copy')]
  ],
  'bun',
  (val) => console.log('tab:', val),
  'my_pm_tab'
)
```

## Tham số và giá trị trả về

- `dom`: Nút vật chủ để gắn
- `item_li`: Mảng cấu hình tab `[[val, label, renderPanel?], ...]`, trong đó `label` hỗ trợ chuỗi hoặc hàm
- `active_val`: Giá trị mục được chọn mặc định
- `onChange(val)`: Hàm gọi lại khi mục được chọn thay đổi
- `store_key`: Tên khóa lưu trữ cục bộ `localStorage` tùy chọn
- Trả về `[setVal, setLabels, unmount]`: hàm chuyển đổi chủ động, hàm cập nhật văn bản nhãn tại chỗ và hàm dọn dẹp
