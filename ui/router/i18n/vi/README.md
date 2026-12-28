# Định tuyến phía client và chuyển đổi trang

Khởi tạo định tuyến bằng bốn hàm bắt buộc. Sau khi cấu hình các hành vi tùy chọn, gọi `mount(main)` để gắn vào container chính và bắt đầu chặn các liên kết nội bộ.

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## Bốn hàm bắt buộc

- `routeParse(pathname, hash)` trả về `[lang, out, hash, canonicalPath?]`, lần lượt là ngôn ngữ, định danh trang, neo và đường dẫn chuẩn.
- `pageLoad(lang, out, signal)` lấy dữ liệu trang, trả về `[RT_OK, page_li, side_li?]`. Khi không tìm thấy trang, trả về `[RT_NOT_FOUND, page_li]`; khi lỗi mạng, trả về `[RT_NET_ERR, err]`.
- `viewLoad(page_li, is_nf, signal)` tải module chế độ xem, trong đó `is_nf` cho biết có phải là trang 404 hay không.
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` gắn chế độ xem, có thể trả về hàm tháo của trang hiện tại.

## Các hành vi tùy chọn

- `setKeepScroll(['ui/index'])` chỉ định danh sách định danh trang cần ghi nhớ vị trí cuộn. Khi rời trang, vị trí được lưu theo đường dẫn và tham số truy vấn; khi quay lại bằng liên kết thường, vị trí được khôi phục ngay sau khi chế độ xem được gắn. Với liên kết có neo, hệ thống ưu tiên định vị đến mục tiêu; khi dùng nút tiến và lùi của trình duyệt, vị trí được khôi phục về trạng thái khi rời đi.
- `setSkip(prefix_li)` thiết lập tiền tố đường dẫn cần bỏ qua. `setHashRoute(true)` dùng cho định tuyến neo ngoại tuyến. `setCache(false)` và `setPrefetch(false)` lần lượt tắt bộ nhớ đệm trang và tải trước khi di chuột.
- `setOnStart(fn)` thực thi `fn(url)` trước khi gửi yêu cầu, có thể trả về một hàm để dừng chỉ báo tải. `setInitialCleanup(fn)` cung cấp logic tháo cho trang ban đầu.
- `setOnSwap(fn)` thực thi `fn(page_li, side_li, route_li, is_nf, signal)` trước khi thay thế chế độ xem. `setOnDone(fn)` thực thi `fn(url, canonicalPath, hash, is_nf)` sau khi hoàn tất. `setOnError(fn)` nhận `fn(url, err)`.

## Thao tác với trang

`go(url, force?)` khởi tạo điều hướng, `curState()` đọc vị trí hiện tại, `cacheClear()` xóa bộ nhớ đệm. Khi rời ứng dụng, gọi `unmount()` để hủy các yêu cầu đang thực hiện, gỡ các trình lắng nghe và tháo trang hiện tại.
