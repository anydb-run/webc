# Thành phần tìm kiếm bảng lệnh toàn cục

Nút tìm kiếm tròn hiệu ứng kính mờ kết hợp bảng lọc bật lên, hỗ trợ phím tắt `/` và `Cmd+K`, tự động cập nhật nguồn dữ liệu tìm kiếm không cần làm mới khi chuyển ngôn ngữ, chọn bằng phím lên/xuống và bố cục tự thích ứng với bàn phím mềm trên thiết bị di động.

## Ví dụ sử dụng

```js
// Cách 1: Truyền vào (lang) => bộ tải danh sách, tự động cập nhật dữ liệu không cần làm mới khi chuyển ngôn ngữ
const [setList, unmount] = Search(
  nav_right,
  (lang) => fetchCatalog(lang),
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)

// Cách 2: Phối hợp với $i18n để chủ động đẩy hàm tải mới nhất (hiệu lực ngay trong thời gian bảng điều khiển đang mở)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList(() => [[copy_title, copy_brief, '/Copy']])
})
```

## Tham số và xuất

- Export mặc định `Search(dom, source, pop_dom, onPick)`: gắn nút tìm kiếm và phím tắt toàn cục, trả về `[setList, unmount]`, `setList(nextSource)` cũng nhận hàm tải
- Export có tên `searchOpen(pop_dom, source, onPick, onClose, onPushSub)`: trực tiếp mở bảng điều khiển tìm kiếm và trả về hàm đóng
- `source(lang)`: hàm tải trả về danh sách `[name, brief, href?]` hoặc Promise, tự động gọi lại khi chuyển ngôn ngữ
