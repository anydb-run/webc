# Thành phần chuyển tab (hỗ trợ góc lõm liền mạch và lưu trạng thái)

Thành phần thanh tab đa nền tảng, hỗ trợ chuyển đổi điều hướng thuần túy, kết xuất tab tùy chỉnh và chế độ xem tab góc bo liền mạch với panel nội dung.

Khi chỉ cần thanh tab gạch dưới ngắn, dùng [TabLine](https://webc.site/zh/ui/TabLine). Cả hai dùng chung trạng thái được chọn và thao tác bàn phím. Phím mũi tên trái/phải chuyển tuần hoàn, `Home` và `End` di chuyển đến đầu/cuối.

## Các điểm tích hợp

Mỗi mục cần cung cấp ít nhất giá trị và nhãn. Khi cần tùy chỉnh nội dung, truyền thêm `renderPanel(panel)` và `labelRender(button)`. `setVal(value)` mặc định kích hoạt `onChange(value)` khi giá trị thay đổi; chỉ đồng bộ giao diện thì dùng `setVal(value, false)`. Khi gỡ bỏ, gọi `unmount()`.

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
- `item_li`：Mảng cấu hình tab `[[val, label, renderPanel?, labelRender?], ...]`, `label` cố định là chuỗi, `labelRender(btn)` dùng để gắn nội dung tùy chỉnh vào trong nút
- `active_val`: Giá trị mục được chọn mặc định
- `onChange(val)`: Hàm gọi lại khi mục được chọn thay đổi
- `store_key`: Tên khóa lưu trữ cục bộ `localStorage` tùy chọn
- Tham số thứ sáu `lazy` mặc định là `false`. Truyền `true` thì mỗi panel chỉ chạy `renderPanel` khi lần đầu được chọn; chuyển đi rồi quay lại sẽ giữ nguyên nội dung đã nhập. Khi cần tải bất đồng bộ, callback panel có thể trả trực tiếp hàm dọn dẹp của [lazyMount](../lazyMount/).
- Trả về `[setVal, setLabels, unmount]`：hàm chuyển đổi chủ động, hàm cập nhật văn bản tab theo vị trí `setLabels([label, ...])` và hàm dọn dẹp
