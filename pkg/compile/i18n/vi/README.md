# @webc.site/compile

Thư viện công cụ biên dịch phía front-end dựa trên [oxc-parser](https://www.npmjs.com/package/oxc-parser) và [magic-string](https://www.npmjs.com/package/magic-string).

Hoàn thành ba tác vụ biên dịch cốt lõi: ghi lại các lệnh gọi `$i18n` bên trong component, xác thực và đóng gói các mục dịch `.nt` thành gói ngôn ngữ nén, quét các phụ thuộc module tương đối và gói của bên thứ ba trong mã nguồn.

## Cách sử dụng

Bản demo lấy từ [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

```js
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { i18nTransform } from '@webc.site/compile'
import { importScan } from '@webc.site/compile/deps.js'
import { checkNt, compileNt } from '@webc.site/compile/nt.js'

const SRC =
  "import { $i18n } from '@webc.site/i18n'\n" +
  "import { $txt } from '@webc.site/web'\n" +
  "import helper from './helper.js'\n\n" +
  'export default (el, name) =>\n' +
  '  $i18n((hello) => {\n' +
  '    $txt(el, hello(name) + helper())\n' +
  '  })\n'

// Chuyển đổi hàm callback `$i18n` thành truy cập chỉ số mảng ở chế độ production, đồng thời tạo source map
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Trích xuất đường dẫn module tương đối và tên gói npm của bên thứ ba từ mã nguồn
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Xác thực và xây dựng riêng biệt các gói ngôn ngữ Web ESM và Lynx JSON
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: Xin chào, $[name]\n'
  )
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/en/_.nt'),
    'hello: Hello, $[name]\n'
  )

  await checkNt({ dir_li: ['ui'], cwd: work_dir, from_lang: 'zh' })
  const web_res = await compileNt({
      dir_li: ['ui'],
      cwd: work_dir,
      from_lang: 'zh',
      target: 'web'
    }),
    lynx_res = await compileNt({
      dir_li: ['ui'],
      cwd: work_dir,
      from_lang: 'zh',
      target: 'lynx'
    })

  console.log(
    'web assets:',
    web_res.asset_li.map((a) => a.filename)
  )
  console.log(
    'lynx assets:',
    lynx_res.asset_li.map((a) => a.filename)
  )
} finally {
  rmSync(work_dir, { recursive: true, force: true })
}
```

## Giao diện

### i18nTransform

Được xuất từ cổng mặc định của `@webc.site/compile`, chữ ký `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- Thay thế các lệnh nhập và gọi `$i18n` từ `@webc.site/i18n` bằng `i18nReg` (chế độ sản xuất) hoặc `i18nDev` (chế độ phát triển)
- Xác minh callback phải là hàm mũi tên và mọi tham số hình thức đều là định danh thuần, an toàn viết lại các tham chiếu tham số chưa bị che phủ trong chuỗi phạm vi (hỗ trợ khai triển thuộc tính viết tắt của đối tượng như `{ hello }` -> `{ hello: _l[0] }`)
- Trả về `{ code, map, changed }`; khi không liên quan đến `$i18n` thì trả về nguyên dạng với `changed: false`

### Chuyển đổi đóng gói thành phần độc lập

Đồng thời xuất từ điểm vào mặc định của `@webc.site/compile`:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`：Viết lại `$i18n(...)` thành một lời gọi ESM chạy độc lập `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`：Chuyển đổi các lệnh nhập tương đối `cssLoad` và `../` trong sản phẩm của bước đầu tiên thành cấu trúc thư mục gốc phát hành, chèn CSS đã nén và các tham chiếu `./svg/<hash>.js` đã loại bỏ trùng lặp, đồng thời chuyển hướng `./i18n/<comp>/`

### Công cụ đường dẫn tệp

Import từ `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: Chuyển đổi đồng nhất thành đường dẫn dùng dấu gạch chéo POSIX:
- `realDir(path_str)`: Chuẩn hóa và phân giải đường dẫn thư mục thực tế sau khi xử lý liên kết tượng trưng:
- `isDir(path_str)`: Kiểm tra xem đường dẫn có tồn tại và là thư mục hay không:

### compileNt

Nhập từ `@webc.site/compile/nt.js`, quét các mục từ trong `i18n/<ngôn ngữ>/_.nt` tại thư mục được chỉ định và biên dịch thành gói ngôn ngữ thông qua [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) và [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- Nhận cấu hình `{ dir_li, cwd, from_lang = 'zh', target = 'web', mode = 'prod', suffix = '.js', include_demo = false }`
- Hỗ trợ `target: 'web'` (mặc định xuất mảng ESM và các mô-đun hàm mũi tên, tự động chèn chuyển nghĩa HTML tối giản khi cần) và `target: 'lynx'` (xuất mảng các đoạn JSON cô đọng)
- Ở chế độ dev, xuất từng gói component theo `<comp_key>/<lang>.js`; ở chế độ production, tổng hợp toàn bộ component theo ngôn ngữ và dùng 12 ký tự đầu của SHA-256 dạng base64url làm tên tệp, các mục bị thiếu tự động fallback về ngôn ngữ nguồn và ghi vào `diag_li`
- Trả về `{ manifest, asset_li, diag_li }`

### checkNt

Nhập từ `@webc.site/compile/nt.js`, thực hiện tiền kiểm cấu trúc tĩnh và cú pháp:

- Chấp nhận cấu hình `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- Bắt buộc mỗi thư mục ngôn ngữ chỉ tồn tại tối đa một tệp `_.nt`, tên khóa tuân thủ quy tắc định danh và giá trị chỉ giới hạn ở chuỗi hoặc mảng chuỗi, đồng thời xác minh tính hợp lệ của các vị trí biến [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### importScan

Nhập từ `@webc.site/compile/deps.js`, `importScan(code, file_path = 'input.js')` phân tích `import` tĩnh và `import()` động dạng hằng số:

- Trả về `{ rel_li, pkg_li }`, tự động khử trùng lặp và lọc các giao thức tích hợp `node:` và `bun:`, dùng cho `webc add` để phân tích đệ quy phụ thuộc thành phần và thu thập tên gói

### Mã lỗi và hằng số

Nhập từ `@webc.site/compile/const.js`:

- Mã lỗi số: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Hằng số chế độ và mục tiêu: `MODE_DEV`, `MODE_PROD`, `TARGET_WEB`, `TARGET_LYNX`, `IDENT_RE`
