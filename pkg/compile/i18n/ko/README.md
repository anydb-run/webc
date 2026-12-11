# @webc.site/compile

[oxc-parser](https://www.npmjs.com/package/oxc-parser) 및 [magic-string](https://www.npmjs.com/package/magic-string) 기반 프런트엔드 컴파일 타임 유틸리티 라이브러리입니다.

세 가지 핵심 컴파일 작업을 수행합니다: 컴포넌트 내 `$i18n` 호출 재작성, `.nt` 번역 항목 검증 및 압축 언어 팩 패키징, 소스 코드 상대 경로 및 서드파티 패키지 의존성 스캔.

## 사용

데모는 [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js)에서 가져왔습니다:

```js
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { i18nTransform } from '@webc.site/compile'
import { importScan } from '@webc.site/compile/deps.js'
import { checkNt, compileNt } from '@webc.site/compile/nt.js'

const SRC =
  "import { $i18n } from '@webc.site/i18n'\n" +
  "import { $txt } from '../dom/_.js'\n" +
  "import helper from './helper.js'\n\n" +
  'export default (el, name) =>\n' +
  '  $i18n((hello) => {\n' +
  '    $txt(el, hello(name) + helper())\n' +
  '  })\n'

// $i18n 콜백 함수를 프로덕션 환경의 배열 인덱스 접근 방식으로 변환하고 소스 맵을 생성
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// 소스 코드의 상대 모듈 경로와 서드파티 npm 패키지 이름 추출
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Web ESM 언어 팩 검증 및 생성
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: 안녕하세요, $[name]\n'
  )
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/en/_.nt'),
    'hello: Hello, $[name]\n'
  )

  await checkNt({ dir_li: ['ui'], cwd: work_dir, from_lang: 'zh' })
  const web_res = await compileNt({
    dir_li: ['ui'],
    cwd: work_dir,
    from_lang: 'zh'
  })

  console.log(
    'web assets:',
    web_res.asset_li.map((a) => a.filename)
  )
} finally {
  rmSync(work_dir, { recursive: true, force: true })
}
```

## 인터페이스

### i18nTransform

`@webc.site/compile` 기본 진입점에서 내보내며, 시그니처 `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- `@webc.site/i18n`에서 가져온 `$i18n` 임포트 및 호출을 `i18nReg`(프로덕션 모드) 또는 `i18nDev`(개발 모드)로 대체
- 검증 콜백은 화살표 함수여야 하고, 형식은 모두 순수 식별자여야 하며, 스코프 체인 내에서 마스킹되지 않은 매개변수 참조를 안전하게 재작성합니다(객체 약어 속성 확산 지원, 예: `{ hello }` -> `{ hello: _l[0] }`)
- `{ code, map, changed }` 반환. `$i18n`에 관련되지 않으면 `changed: false`를 그대로 반환합니다

### 독립 컴포넌트 번들링 변환

`@webc.site/compile` 기본 엔트리에서 동일하게 내보냄:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: `$i18n(...)`을 독립 ESM 런타임 호출 `i18nComp(import.meta.url, ...)`으로 재작성
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: 1단계 산출물의 `cssLoad`와 `../` 상대 import를 공개 루트 디렉터리 구조로 재작성하고, 압축 CSS와 중복 제거된 `./svg/<hash>.js` 참조를 주입하며 `./i18n/<comp>/`를 리다이렉트

### 도구 및 버전 읽기

`@webc.site/compile/fs.js`에서 가져오기:

- `posNorm(path_str)`: POSIX 슬래시 경로로 통일 변환
- `realDir(path_str)`: 심볼릭 링크 해석 후의 실제 디렉터리 경로를 정규화
- `isDir(path_str)`: 경로가 존재하는지 및 디렉터리인지 판단
- `sha(input, len = 12, enc = 'base64url')`：절단된 SHA-256 다이제스트 계산
- `csvSplit(li)`：쉼표로 구분된 목록을 분할하고 중복 및 빈 항목 제거
- `pkgVerRead(dir, fallback = '0.1.0')`：대상 디렉터리의 `package.json` 버전 번호 읽기

### compileNt

`@webc.site/compile/nt.js`에서 가져오며, 지정 디렉터리 하위의 `i18n/<언어>/_.nt` 항목을 스캔하여 [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt)와 [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)를 통해 언어 팩으로 컴파일:

- `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }` 구성 허용
- 기본적으로 ESM 배열과 화살표 함수 모듈을 내보내며, 필요에 따라 최소한의 HTML 이스케이프를 내장합니다. 각 `manifest` 항목에는 `lang_li`도 함께 기록됩니다
- 개발 모드 또는 `demo_only` 모드에서는 `<comp_key>/<lang>.js` 형식으로 독립 컴포넌트/데모 패키지를 출력합니다. 프로덕션 모드에서는 언어별로 주요 컴포넌트를 통합하고 SHA-256 앞 12자리를 base64url로 인코딩하여 파일명으로 사용합니다. 누락된 항목은 자동으로 소스 언어로 대체 채워 넣고 `diag_li`에 기록합니다
- `{ manifest, asset_li, diag_li }` 반환

### checkNt

`@webc.site/compile/nt.js`에서 가져오며, 정적 구조 및 문법 사전 검사를 실행:

- `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }` 구성을 수락
- 각 언어 디렉터리 내 단일 `_.nt` 파일만 존재하도록 강제하고, 키 이름은 식별자 규격을 충족하며 값은 문자열 또는 문자열 배열로만 제한하고, [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) 변수 슬롯 유효성을 검증

### 종속성 스캔 및 검사

`@webc.site/compile/deps.js`에서 다음을 가져옵니다：

- `importScan(code, file_path = 'input.js')`：정적 `import`와 리터럴 동적 `import()`를 파싱하여 `{ rel_li, pkg_li }`를 반환합니다. 자동으로 중복을 제거하고 `node:` 및 `bun:` 내장 프로토콜을 필터링합니다
- `bareImportFind(out_dir, skip_name = '')`：빌드 결과물인 `.js` 파일을 재귀적으로 스캔하여, 아직 베어 npm 패키지 임포트를 포함하는 첫 번째 `[rel, pkg_li]`를 반환합니다（모두 제거되면 `null` 반환）

### 오류 코드 및 상수

`@webc.site/compile/const.js`에서 가져오기:

- 수치 오류 코드: `ERR_NT_NESTED`(1), `ERR_NT_KEY`(2), `ERR_NT_VAR`(3), `ERR_MACRO_ARG`(4), `ERR_KEY_MISSING`(5), `ERR_NT_MULTI`(6), `ERR_NT_EMPTY`(7)
- 모드 상수: `MODE_DEV`, `MODE_PROD`, `IDENT_RE`
