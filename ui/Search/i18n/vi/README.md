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

// Cách 2: Kết hợp $i18n để chủ động đẩy danh sách mới nhất (hiệu lực ngay trong thời gian bảng đang mở)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList([[copy_title, copy_brief, '/Copy']])
})
```

## Tham số và xuất

- Xuất mặc định `Search(dom, source, pop_dom, onPick)`: gắn nút tìm kiếm và phím tắt toàn cục, trả về `[setList, unmount]`
- Xuất có tên `searchOpen(pop_dom, source, onPick, onClose)`: trực tiếp bật bảng tìm kiếm và trả về hàm đóng
- `source`: hỗ trợ mảng danh sách `[name, brief, href?]` hoặc hàm tải động `(lang) => list | Promise<list>`
