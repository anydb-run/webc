# Nạp mô-đun bất đồng bộ và bộ tải thử lại

Công cụ gắn sandbox bất đồng bộ bằng JS thuần túy, trong quá trình gắn sẽ tự động hiển thị hiệu ứng tải [Load](../Load/) bằng CSS thuần túy, đồng thời xử lý việc hủy bỏ do tranh chấp, bắt lỗi và hiển thị nút thử lại khi dùng `import()` động; khi gỡ bỏ, công cụ sẽ tự động thu hồi vòng đời của các mô-đun con.

## Ví dụ sử dụng

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Nạp thất bại, nhấp để thử lại'
)
```

## Tham số và giá trị trả về

- `host`: nút chứa để nạp
- `loader`: hàm nạp mô-đun trả về Promise `() => import(...)`, cần xuất mặc định `(dom) => unmount`
- `onReady`: hàm gọi lại tùy chọn khi hoàn tất (kích hoạt sau khi nạp thành công hoặc hiển thị nút thử lại)
- `errTextGet`: hàm tùy chọn để lấy văn bản lỗi `() => string`
- Trả về hàm dọn dẹp `unmount()`, hủy các lần nạp chưa hoàn tất và gỡ bỏ các chế độ xem con đã được nạp
