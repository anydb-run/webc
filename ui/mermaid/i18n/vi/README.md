# Chuyển đổi sơ đồ luồng Mermaid sang SVG

Trong khu demo, hãy chuyển giữa nhánh cache, thử lại khi thất bại và nhóm dịch vụ; chỉ cần chỉnh sửa mã nguồn là có thể xem trước. Mỗi ví dụ giữ riêng các chỉnh sửa của mình, nhấp「Khôi phục ví dụ」chỉ đặt lại ví dụ hiện tại.

Cả trình duyệt và phía máy chủ đều có thể trực tiếp tạo sơ đồ luồng, không cần truy cập phần tử trang. Thành phần Markdown `Md` chỉ nạp trình kết xuất khi gặp khối mã `mermaid`.

```js
const svg = mermaid(`flowchart TD
  subgraph api["Tầng tiếp cận"]
    direction LR
    A["Cổng<br>9000"] --> B["Dịch vụ"]
  end
  B ==>|Ghi vào| C[("Lưu trữ")]`)
```

- `mermaid(src)` đồng bộ trả về chuỗi SVG. Khi loại biểu đồ không được hỗ trợ hoặc không có nút thì trả về chuỗi rỗng, `Md` giữ nguyên khối mã gốc.
- `isFlowchart(src)` chỉ kiểm tra khai báo `flowchart` hoặc `graph`, khi import riêng lẻ không nạp mã bố cục và vẽ.
- Nếu cần đọc tọa độ nút, có thể gọi lần lượt `parseFlow(src)`, `layoutGraph(parsed)` và `renderSvg(layout)`. Khi phân tích thất bại, `parseFlow` trả về `null`.

## Bố cục

- Hỗ trợ `TD`, `TB`, `BT`, `LR`, `RL`. Nhóm lồng nhau có thể dùng `direction` để chỉ định hướng riêng.
- Tiêu đề nhóm nằm phía trên viền, đoạn gạch ngắn bên trái được căn với viền. Đường nối xuyên tầng đi vòng phía ngoài tầng giữa. Trên màn hình hẹp có thể cuộn ngang trong biểu đồ `Md`.
- Có thể bỏ khoảng trắng hai bên đường nối, ví dụ `A-->B`. Dùng `A & B --> C` để gộp nhánh, dùng `A -.->|Thử lại| A` để vẽ vòng lặp tự.
- Nút có thể xuống dòng bằng `<br>`, `\n` hoặc ký tự xuống dòng trong ngoặc kép. Dòng đầu hiển thị tên, các dòng sau hiển thị mô tả bằng cỡ chữ nhỏ hơn.
- Hỗ trợ nút hình chữ nhật, chữ nhật bo góc, viên nang, hình trụ, hình thoi, hình tròn và nút quy trình con, cùng đường liền, đường đứt, đường đậm và mũi tên hai chiều.

Nút cũng có thể viết dạng `A@{ shape: cyl, label: "数据库" }`. Hình dạng không được hỗ trợ sẽ hiển thị nhãn bằng hình chữ nhật. Đường nối có thể mang số thứ tự; hiện chưa xử lý hiệu ứng chuyển động và đường cong tùy chỉnh.

## Mở rộng và xác thực

- Khi thêm cú pháp nút, đăng ký ký hiệu mở-đóng và tên hình vào bảng hình dạng trong `node.js`. Ký hiệu mở dài đặt trước ký hiệu mở ngắn, ví dụ khớp `[[` trước rồi mới khớp `[`.
- `scan.js` chịu trách nhiệm xác định ranh giới của câu lệnh, thuộc tính và nhãn. Dấu phẩy, chấm phẩy và ký tự xuống dòng trong ngoặc kép đều được giữ nguyên; ngoặc trong giá trị thuộc tính có thể lồng nhau. Kiểu dáng vẫn do `style.js` kiểm tra riêng.
- `rank.js` dùng chồng xác định để duyệt các nút, chỉ loại bỏ cạnh hồi quy và cạnh trùng khi tính tầng. `route.js` phân bổ cổng theo đường nối gốc, chỉ lấy mẫu đường cong khi sơ đồ có nhãn đường nối.
- Sau khi thay đổi cú pháp hoặc bố cục, chạy `bun test test/mermaid.test.js test/dist.test.js` để kiểm tra cấu trúc sơ đồ, tọa độ và kích thước khi nhúng theo yêu cầu. Dùng demo trên trang để rà soát lại nhánh, vòng lặp tự và nhóm.

## Màu sắc

Nhóm ngoài cùng và nhãn đường nối trong suốt, nhóm lồng nhau nền xám nhạt, nút nền trắng. Đường nối bị ngắt tại viền nhãn để tránh đi xuyên qua chữ. Mặc định không dùng đổ bóng.

- `--mmd-border` thống nhất kiểm soát viền của nhóm và nút.
- `--mmd-accent` kiểm soát đoạn gạch ngắn tiêu đề, đường đậm và nhãn của chúng, mặc định dùng màu chủ đạo của trang `--c-main`. `--mmd-line` kiểm soát đường nối thường.
- `--mmd-fg` và `--mmd-sub` lần lượt kiểm soát chữ chính và chữ mô tả. Nhãn đường nối dùng nửa đậm, viền cùng màu với chữ, độ rộng nét vẽ theo độ dày nét chữ, nhãn đường đậm dùng màu chủ đạo, nhãn thường dùng màu chữ mô tả.
- `--mmd-group` kiểm soát màu nền nhóm lồng nhau, `--mmd-card` kiểm soát màu nền nút. `--mmd-node` có thể ghi đè màu nền nút.
- Màu nút được chỉ định bằng `style` hoặc `classDef` trong biểu đồ có độ ưu tiên cao hơn kiểu mặc định.
