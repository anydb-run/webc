# Thẻ và danh sách kính mờ liền mạch

Thẻ liên kết/thao tác có hiệu ứng kính mờ bán trong suốt và danh sách lưới tự thích ứng; khi di chuột sẽ hiện mũi tên nhỏ bên phải và hỗ trợ làm nổi bật trạng thái được kích hoạt.

## Các điểm chính khi tích hợp

Khi gọi `Card(dom)` để gắn thẻ, sau đó dùng `init(item_li, index?)` để hiển thị liên kết thông thường, trình duyệt sẽ chịu trách nhiệm chuyển hướng. Sau khi truyền `onPick(item, index)`, việc nhấp chuột sẽ chuyển đổi mục được chọn trước, sau đó chuyển mục gốc và chỉ số cho hàm callback để ứng dụng xử lý điều hướng. Dùng `setActive(-1)` để xóa bỏ trạng thái nổi bật, và khi rời khỏi trang thì gọi `unmount()`。

## Ví dụ sử dụng

```js
const [init, setActive, unmount] = Card(host, openCard)
init([['Copy', 'Sao chép thành phần với một cú nhấp', '/Copy']], 0)
```

## Tham số và xuất

- `Card(dom, onPick?)` trả về `[init, setActive, unmount]`. Mỗi mục có dạng `[name, brief, href?]`. Khi `init` không có chỉ số, vị trí được chọn vẫn hợp lệ sẽ được giữ nguyên.
- Xuất có tên `cardOne(dom, name, brief, href, onTap)`: gắn một thẻ duy nhất và trả về `unmount()`
- `.Card > .Name` sử dụng bố cục flex ngang, cho phép xuống dòng, để hiển thị các nhãn trạng thái song song bên cạnh tiêu đề
- `.Card.Draft`：biến thể trạng thái nháp, sử dụng viền mỏng nét đứt màu hổ phách cùng nền kính ấm nhạt, nhằm phân biệt các mục chưa xuất bản trong chế độ phát triển
