# preload: tải trước module

`preload(loader)` trả về `[load, peek]`. Lần gọi `load()` đầu tiên mới bắt đầu tải, các lần gọi đồng thời trên cùng một module dùng chung một Promise. Sau khi thất bại, lần gọi tiếp theo sẽ tải lại. `peek()` trả về đồng bộ module đã tải, trả về `undefined` khi chưa hoàn tất.

`onIntent(button, load)` tải trước khi con trỏ di chuyển vào, nhấn hoặc bàn phím tập trung, trả về hàm hủy lắng nghe. Khuyến nghị chỉ tải trước module, đợi người dùng nhấp chuột rồi mới yêu cầu dữ liệu nghiệp vụ, đồng thời dùng `lazyView` hoặc `lazyDialog` để hiển thị trạng thái chờ và thử lại.

## Tham số và xuất

- `loadCached(loader)` trả về một hàm tải. Lần gọi đầu tiên và các lần gọi đồng thời sẽ dùng chung một Promise duy nhất; khi thành công, hàm sẽ trả về đồng bộ giá trị đã được lưu trong bộ nhớ đệm, còn khi thất bại thì có thể thử lại. Hàm này phù hợp với các trường hợp cần gắn đồng bộ các thành phần đã được tải.
- `loadOnce(loader)` chỉ trả về hàm tải, phù hợp với các nút và hộp thoại không cần đọc kết quả đồng bộ. Các lần gọi đồng thời dùng chung một Promise, sau khi thất bại có thể thử lại.
- `preload(loader)`: `loader()` trả về Promise hoặc kết quả nhập module có thể chờ. `load()` trả về Promise tải được chia sẻ, khi tải thất bại sẽ xóa bộ nhớ đệm để lần sau thử lại, `peek()` trả về module đã hoàn tất.
- `onIntent(el, load)`: Lắng nghe các sự kiện `pointerenter`, `pointerdown` và `focus` của `el` rồi gọi `load()`, trả về hàm hủy lắng nghe. Khi sự kiện kích hoạt, bỏ qua lỗi tải, việc tải chính thức vẫn có thể gọi lại `load()` và xử lý lỗi.
