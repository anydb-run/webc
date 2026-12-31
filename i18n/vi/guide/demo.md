# Hướng dẫn viết và gỡ lỗi bản demo

Mỗi component đều có bản xem trước độc lập, tự chứa bên trong `ui/<Comp>/demo/`, không cần phụ thuộc backend phía trước và hỗ trợ đa ngôn ngữ, giúp gỡ lỗi độc lập và nghiệm thu tự động bằng trình duyệt.

## 1. Quy phạm viết bản demo (`ui/<Comp>/demo/`)

- Tệp vào `demo/_.js` xuất hàm thuần túy `(dom) => unmount`; khi unmount, dùng `$unRoot(wrap, [...])` để dọn component, subscription `i18n` và các nút DOM.
- Nội dung demo được viết trong `demo/i18n/zh/_.nt` và làm mới tại chỗ qua `$i18n` (cấm hardcode chuỗi ngôn ngữ tự nhiên, cũng không được tái sử dụng file `_.nt` của chính component khi không có `demo/i18n/`).
- Bố cục container chung ưu tiên tái sử dụng [ui/_demo](../../../ui/_demo/_.js) (như `DemoRow`, `DemoCol`, `DemoMsg`); kiểu dáng riêng cho demo component viết trong `demo/_.styl`, cấm đưa khoảng cách, nền hoặc viền dùng cho trình bày ngược vào file `_.styl` của chính component.
- Cấm viết `@import '../_.styl'` hoặc `@import` chéo component trong `demo/_.styl`; component cần demo và các component phụ thuộc được nhập qua `import` của JS.
- Dùng dữ liệu mô phỏng để hiển thị trạng thái cốt lõi và tương tác điển hình, tránh các yếu tố lặp thừa:
  - Không lặp lại tên component, đoạn giới thiệu dài hay nút chuyển ngôn ngữ "Tiếng Trung / English" trong demo
  - Thanh trên cùng của trang demo đã tích hợp [I18n](../../../ui/I18n/); khi gỡ lỗi một component bằng `bun dev <Comp>`, [dev.js](../../../pkg/cli/src/cmd/dev.js) sẽ tự động gắn bộ chuyển ngôn ngữ toàn cục ở góc trên bên phải
  - Component dạng modal (như [Box](../../../ui/Box/)) được kích hoạt bằng nút bấm, không tự động hiện lên che khuất toàn trang khi mount

## 2. Lệnh gỡ lỗi cục bộ

- Khởi động bản xem trước trang demo toàn bộ thư viện (tự động build lại index và hot reload khi thêm hoặc sửa component và mục từ trong `ui/`):

```sh
bun dev
```

- Khởi động bản xem trước cô lập một component (hỗ trợ HMR và cập nhật nóng mục từ):

```sh
bun dev Copy
```

- Trình duyệt thống nhất truy cập `http://127.0.0.1:3000` (dùng `127.0.0.1` thay vì `localhost`).

## 3. Danh mục kiểm tra nghiệm thu trình duyệt

- Kiểm tra console và request mạng không có 4xx/5xx hay ngoại lệ script.
- Không có thanh cuộn ngang tràn ở cả chế độ desktop (`1280x800`) và mobile (`390x844`).
- Khi chuyển đổi ngôn ngữ (như Trung / Anh / Nhật / Ả Rập RTL), tiêu đề demo, nút bấm và nội dung trạng thái đồng bộ làm mới tại chỗ.
- Tab, dropdown, modal mở và đóng bằng Esc/mask, phản hồi sao chép, tìm kiếm lọc và điều hướng bàn phím đều hoạt động bình thường.
- Viền của danh sách card, ô input, khung code và nút icon thẳng hàng, không có hiện tượng chữ bị ép xuống dòng.
