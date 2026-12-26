# VirtualList Danh sách ảo

Kết hợp với `Scroll` để render danh sách dài theo phạm vi hiển thị, hỗ trợ xuống dòng và các hàng lưới có chiều cao bằng nhau. Bản demo bao gồm mười nghìn bản ghi.

`VirtualList(view, list, estimate, render, grid = false)` trả về `{ init, reveal, unmount }`.

- `view` truyền vào `scrollView(inner)`, `list` là phần tử chứa các tùy chọn, thường chính là `inner`.
- `estimate` là chiều cao ước tính mỗi hàng, tính bằng pixel, không bao gồm khoảng cách lưới. Với lưới nhiều cột, truyền `grid = true`.
- `render(start, end)` cập nhật đồng bộ các phần tử con trực tiếp, phạm vi bao gồm điểm đầu, không bao gồm điểm cuối. Khi nhấp, cần cộng `start` vào chỉ số cục bộ.
- `init(count)` đặt lại vị trí sau khi dữ liệu thay đổi. Khi tối đa 32 mục, render trực tiếp toàn bộ.
- `reveal(index, block)` định vị đến mục được chỉ định, mặc định chỉ cuộn khoảng cách cần thiết, cũng có thể truyền `'center'` để căn giữa.
- `unmount()` hủy lắng nghe và khôi phục kiểu giữ chỗ, các phần tử con của danh sách do bên gọi quản lý.
