# Điều hướng tab có thể tùy chỉnh giao diện

[Tab](https://webc.site/zh/ui/Tab) và [TabLine](https://webc.site/zh/ui/TabLine) dùng chung bộ trạng thái được chọn và thao tác bàn phím này. Khi chỉ cần điều hướng tab, có thể sử dụng trực tiếp.

```js
const { nav, setVal, setLabels, unmount } = TabBase(
  host,
  [['day', 'Ngày'], ['week', 'Tuần']],
  'day',
  (value, keyboard) => show(value)
)
```

- Mỗi mục lần lượt là giá trị, nhãn và hàm `render(button, label)` tùy chọn. Callback render có thể trả về hàm dọn dẹp.
- Phím mũi tên trái/phải chuyển đổi tuần hoàn, `Home` và `End` chọn mục đầu và cuối. Nút tab sử dụng `.TabBtn`, khi được chọn sẽ thêm lớp `.A`.
- `setVal(value, false)` khi chuyển đổi sẽ không kích hoạt tham số thứ tư `onChange(value, keyboard)`. Tham số thứ năm `onSelect(value, index, previous)` dùng để đồng bộ giao diện bên ngoài, cũng được thực thi khi khởi tạo và chuyển đổi âm thầm. Chỉ số của mục trước đó trong lần gọi đầu tiên là -1.
- Dùng `setLabels(labels)` để cập nhật nhãn tại chỗ, khi hủy tải thì gọi `unmount()`.

## Tham số và xuất

- `TabBase(dom, item_li, active_val, onChange, onSelect)` trả về `{ nav, setVal, setLabels, unmount }`. Mỗi mục trong `item_li` là `[value, label = '', render?]`, `render(button, label)` có thể trả về hàm dọn dẹp. Khi `active_val` không tồn tại sẽ chọn mục đầu tiên.
- `onChange(value, keyboard)` được kích hoạt khi người dùng chuyển đổi, `keyboard` cho biết chuyển đổi qua bàn phím. `onSelect(value, index, previous)` được kích hoạt sau khi khởi tạo, người dùng chuyển đổi và chuyển đổi âm thầm; chỉ số của mục trước đó khi khởi tạo là -1.
- `setVal(value, notify = true, keyboard = false)` cập nhật giá trị được chọn, khi `notify` là false sẽ không gọi `onChange`. `setLabels(label_li)` cập nhật nội dung nhãn theo chỉ số, các mục không được cung cấp sẽ giữ nguyên.
