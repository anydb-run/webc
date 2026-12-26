# Bảng chuyển đổi lệnh đa nguồn

Bảng hiển thị lệnh phức hợp kết hợp `Tab`, `Select`, `Code` và `store`, hỗ trợ nhúng tùy chọn thả xuống vào tiêu đề tab, liên kết thời gian thực với đầu ra lệnh và lưu trữ bền vững tùy chọn cục bộ.

## Các điểm chính khi tích hợp

Mỗi tab phải cung cấp `renderCmd(value)`, trả về chuỗi lệnh tương ứng với tùy chọn hiện tại. Khi không có tùy chọn thả xuống, truyền danh sách rỗng. Tab và hộp thả xuống mỗi bên dùng một khóa lưu trữ độc lập. Sau khi tham số bên ngoài thay đổi, gọi `refresh()` để tính lại lệnh; khi gỡ bỏ, gọi `unmount()`.

## Ví dụ sử dụng

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'Trực tuyến',
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      'Cục bộ',
      [
        ['bun', 'bun'],
        ['npx', 'npx']
      ],
      (pm) => (pm === 'bun' ? 'bun x' : pm) + ' @webc.site/cli add Box',
      'sh',
      'pm_key'
    ]
  ],
  'online',
  'tab_key'
)
```

## Tham số và giá trị trả về

- `dom`: Nút chủ để gắn vào
- `tab_li`: Danh sách tuple thẻ tab `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`, trong đó `opt_li` là danh sách tuple `[[value, label, meta?], ...]`
- `active_val`: Khóa giá trị tab được kích hoạt mặc định
- `store_key`: Tên khóa tùy chọn để lưu trữ bền vững trạng thái chọn tab
- Trả về `[setLabels, refresh, unmount]`: Các hàm cập nhật tiêu đề tab linh hoạt, làm mới bắt buộc nội dung lệnh và hàm dọn dẹp khi hủy gắn kết
