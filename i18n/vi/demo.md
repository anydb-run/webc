# Hướng dẫn viết và gỡ lỗi bản demo

Mỗi component đều có bản xem trước độc lập, tự chứa bên trong `ui/<Comp>/demo/`, không cần liên kết tiền xử lý phía backend và hỗ trợ đa ngôn ngữ, giúp dễ dàng gỡ lỗi độc lập và nghiệm thu tự động bằng trình duyệt.

## 1. Quy phạm viết bản demo（`ui/<Comp>/demo/`）

- Tệp vào `demo/_.js` xuất ra một hàm thuần túy `(dom) => unmount`; khi hủy tải, dùng `$un([...], () => $rm(dom, wrap))` để dọn dẹp component, các subscription `i18n` và các nút DOM.
- Nội dung demo được viết trong `demo/i18n/zh/_.nt` và làm mới tại chỗ thông qua `$i18n` (cấm hardcode chuỗi ngôn ngữ tự nhiên, cũng không được tái sử dụng tệp `_.nt` của chính component khi không có thư mục `demo/i18n/`).
- Đối với bố cục container chung, ưu tiên tái sử dụng [ui/_demo](../../ui/_demo/_.js) (như `DemoRow`, `DemoCol`, `DemoMsg`); các kiểu dáng riêng cho demo của component được viết trong `demo/_.styl`. Cấm đưa các khoảng cách, nền hoặc viền dùng cho mục đích trình bày ngược vào tệp `_.styl` của chính component.
- Cấm viết `@import '../_.styl'` hoặc `@import` chéo component trong `demo/_.styl`; component cần demo và các component phụ thuộc được nhập qua `import` của JS.
- Sử dụng dữ liệu mô phỏng để hiển thị trạng thái cốt lõi và các tương tác điển hình, tránh các yếu tố lặp lại, thừa thãi:
  - Không viết lại tên component, các đoạn giới thiệu dài hoặc nút chuyển đổi ngôn ngữ «Tiếng Trung / English» trong demo.
  - Thanh trên cùng của trang đã tích hợp [I18n](../../ui/I18n/); khi gỡ lỗi một component bằng lệnh `bun dev <Comp>`, [dev.js](../../pkg/cli/src/cmd/dev.js) sẽ tự động gắn bộ chuyển đổi ngôn ngữ toàn cục ở góc trên bên phải.
  - Các component dạng modal (như [Box](../../ui/Box/)) được kích hoạt bằng nút bấm, không tự động hiện lên che khuất toàn bộ trang khi được gắn vào DOM.

## 2. Lệnh gỡ lỗi cục bộ

- Khởi động bản xem trước của toàn bộ thư viện (tự động xây dựng lại chỉ mục và làm mới nóng khi thêm mới hoặc sửa đổi component và mục từ trong `ui/`):

```sh
bun dev
```

- Khởi động bản xem trước cô lập cho một component (hỗ trợ HMR và làm mới nóng các mục từ):

```sh
bun dev Copy
```

- Truy cập thống nhất trong trình duyệt qua `http://127.0.0.1:3000` (dùng `127.0.0.1` thay vì `localhost`).

## 3. Danh sách kiểm tra nghiệm thu trên trình duyệt

- Kiểm tra console và các yêu cầu mạng, đảm bảo không có lỗi 4xx/5xx hay ngoại lệ script.
- Không có thanh cuộn ngang tràn ra ở cả chế độ máy tính để bàn (`1280x800`) và di động (`390x844`).
- Khi chuyển đổi giữa các ngôn ngữ khác nhau (như Tiếng Trung / Tiếng Anh / Tiếng Nhật / Tiếng Ả Rập RTL), tiêu đề demo, nút và văn bản trạng thái phải đồng bộ làm mới tại chỗ.
- Các tab, menu thả xuống, modal khi mở và khi đóng bằng Esc/mask, phản hồi sao chép, bộ lọc tìm kiếm và điều hướng bằng bàn phím đều phải hoạt động bình thường.
- Đường viền của danh sách card, ô nhập liệu, khối code và nút biểu tượng phải thẳng hàng, không bị ép chữ xuống dòng.
