# @webc.site/rsbuild

webc를 위한 [Rsbuild](https://rsbuild.dev/) 컴파일 플러그인, 스타일 검사기 및 공통 부트스트랩 생성기.

Stylus 컴파일 및 컴포넌트 간 스타일 제약 검사 마운트, 컴포넌트/데모 경계에 따른 `$i18n` 매크로 재작성, 개발 시 온디맨드 언어 패키지 및 SSE 핫 리프레시 인터페이스 제공, 런타임 경로 매핑과 부트스트랩 코드 생성을 담당합니다.

## 사용

[basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js)에서 가져온 예시:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// WebC Stylus 및 $i18n 컴파일 플러그인이 포함된 구성 생성
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// 컴포넌트 스타일 규칙 검증(_.styl 내 컴포넌트 간 @import 금지)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## 인터페이스

### rsbuildConf

`rsbuildConf(opts = {})`는 완전한 Rsbuild 구성 객체를 생성합니다:

- `cwd`: 프로젝트 루트 디렉터리이며, 기본값은 `process.cwd()`입니다.
- `entry`: Rsbuild 진입점 객체로, 예: `{ index: './ui/Demo/demo/_.js' }`입니다.
- `out_dir`: 출력 디렉터리로, `cwd`에 대한 상대 경로이며 기본값은 `'dist'`입니다.
- `html_template`: 페이지 템플릿 경로로, HTML 플러그인이 비활성화되지 않은 경우에만 적용됩니다.
- `asset_prefix`: 리소스 주소 접두사이며, 생략 시 Rsbuild 기본값을 사용합니다.
- `clean_dist`: 빌드 전 출력 디렉터리를 정리할지 여부를 결정하며, 기본값은 프로덕션 모드에서 활성화됩니다.
- `flat_hash`: `true`로 설정 시 리소스를 출력 루트 디렉터리에 평평하게 배치하며, 12자리 콘텐츠 해시와 `flat_ext_li`에서 지정한 확장자를 사용합니다. 데모 미리보기 및 사이트 빌드에서 이 모드를 사용합니다.
- `single_bundle`: `true`로 설정 시 비동기 코드 블록 및 인라인 스타일을 비활성화하고 이미지 등 리소스를 Data URL로 변환하여 단일 오프라인 패키지를 생성합니다.
- `imports`: 외부 종속성 매핑으로, 키는 모듈 이름 또는 끝에 `/`가 붙는 접두사이며, 일치하는 임포트는 네이티브 ESM 외부 임포트로 유지됩니다.
- `flat_ext_li`: `flat_hash` 모드에서 사용되는 `[js, css, font, svg, png]` 확장자 목록으로, 기본값은 `['.js', '.css', '.woff2', '.svg', '.png']`입니다.
- `from_lang`: 소스 언어로, 기본값은 `zh`입니다.
- `is_prod`: 프로덕션 모드 활성화 여부를 결정하며, 기본값은 `false`입니다. 활성화 시 `mode: 'production'`으로 설정하고 플러그인에 전달됩니다.
- `manifest` 및 `demo_manifest`: 프로덕션 모드 언어 패키지 목록으로, `i18nReg` 및 `i18nDemo` 생성에 사용됩니다.
- `define`: 컴파일 시 상수 치환 테이블입니다.
- `disable_html`: `true`로 설정 시 HTML 플러그인을 비활성화합니다.
- `emit_manifest`: `true`로 설정 시 Rsbuild 매니페스트 파일을 생성합니다.
- `onI18n`: 사전 업데이트 콜백 `onI18n(comp_key)`로, 생략 시 SSE를 통해 브로드캐스트하여 새로고침합니다.
- `extra_plugins`: WebC 플러그인 뒤에 추가되는 Rsbuild 플러그인 목록입니다.
- `extra_alias`: 런타임 별칭 뒤에 추가되며, 내장된 매핑을 덮어쓸 수 있는 경로 별칭입니다.

구성은 항상 `web` 환경을 사용하며, 리스닝 시 `.git`, `node_modules` 및 모든 수준의 `i18n` 디렉터리를 무시합니다.

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest, onI18n })`는 기본 진입점에서 내보내지며, 모든 필드는 생략할 수 있습니다. `cwd` 기본값은 `process.cwd()`, `from_lang` 기본값은 `zh`, `is_prod` 기본값은 `false`, 매니페스트 기본값은 빈 객체입니다.

개발 요청 접두사 `DEV_I18N_PREFIX`와 이벤트 스트림 경로 `I18N_WATCH_PATH`는 `@webc.site/rsbuild/const.js`에서 내보내며, 각각 `/_i18n/`과 `/_i18n_watch`입니다. 플러그인 동작은 다음과 같습니다:

- `.styl` 파일을 변환하기 전에 `stylCheck`를 실행한 후 `@1-/stylus`를 통해 컴파일합니다.
- `.pug` 템플릿을 브라우저 측 DOM 업데이트 모듈로 컴파일합니다.
- `@webc.site/compile`의 `i18nFile`을 통해 `$i18n` 매크로를 임포트한 모듈을 변환하며, 가장 가까운 `i18n/<from_lang>/_.nt`를 상위로 찾아내고 `demo/` 디렉터리 경계에서 자동으로 절단하여 데모 파일이 경계를 넘어 컴포넌트 본문의 용어를 오용하는 것을 방지합니다.
- 프로덕션 모드에서 메인 패키지 용어는 `manifest`를 거쳐 `i18nReg`로 컴파일되고, 데모 패키지 용어는 `demo_manifest`를 거쳐 `i18nDemo`로 컴파일됩니다.
- 개발 서버는 `/_i18n/<comp_key>/<lang>.js` 온디맨드 컴파일 인터페이스와 `/_i18n_watch` SSE 푸시를 제공합니다. `.nt` 파일 변경을 감지한 후 `onI18n(comp_key)`를 호출하며, 생략 시 SSE 클라이언트에 브로드캐스트합니다.

### boot 및 runtimeMapBuild

`@webc.site/rsbuild/boot.js`에서 가져오기:

- `runtimeMapBuild()`: `@webc.site/rsbuild/css.js`와 `@webc.site/pugc/rt.js`의 실제 경로를 파싱하여 `{ alias, dl_map }`을 반환합니다. `alias`는 Rsbuild가 런타임 임포트를 파싱하는 데 사용되고, `dl_map`은 모듈 이름을 `[다운로드 파일명, 절대 경로]`로 매핑합니다.
- `i18nBootCode(opts)`: 언어 시작 코드 문자열을 생성합니다. `opts`는 다음 필드를 지원합니다:
  - `ui_root`: 컴포넌트 디렉터리로, `ui/$i18n/_.js` 위치 파악에 사용됩니다.
  - `lang_li`: 사용 가능한 언어 목록입니다.
  - `from_lang`: 소스 언어로, 기본값은 빈 문자열입니다.
  - `lang_expr`: 초기 언어로 전달할 표현식 문자열로, 생략 시 런타임에서 감지합니다.
  - `lang_hash_li`: 전체 사이트 언어 패키지 해시 목록으로, 전달 시 `setPacks(lang_base, lang_hash_li)`를 생성합니다.
  - `lang_base`: 언어 패키지 접두사이며, 기본값은 `'/'`입니다.
  - `dev_watch`: `true`로 설정 시 `$i18n/dev.js`에서 `devWatch`를 임포트하고 핫 리로드 이벤트 스트림에 연결합니다.

### stylCheck 및 stylCompile

`@webc.site/rsbuild/stylCheck.js`에서 가져옵니다:

- `stylCheck(code, file_path)`: `/_.styl`로 끝나는 모든 파일에 `@import` 규칙이 있는지 검사하며, 컴포넌트 간 참조가 발견되면 `[10, message]` 구조화된 오류를 발생시키고 `_.js`에서 임포트하도록 안내합니다.
- `stylCompile(code, file_path)`: 먼저 `stylCheck`를 실행한 후 `@1-/stylus`를 통해 네이티브 중첩을 유지하는 CSS 문자열로 컴파일합니다. 개발 미리보기, 사이트 빌드 및 컴포넌트 배포에서 이 진입점을 공유합니다.

### 스타일 주입 및 이벤트 스트림

- `css(txt, root = globalThis.document)`：`@webc.site/rsbuild/css.js`에서 가져옵니다. 스타일 텍스트를 지정된 문서 또는 Shadow Root에 주입하고, 컨테이너별로 중복을 제거하며, 주입된 `CSSStyleSheet`, `<style>` 요소를 반환합니다. 중복되거나 유효하지 않은 경우 `null`을 반환합니다。
- `cssLoad(url, doc = globalThis.document)`：문서에 `url`을 가리키는 스타일시트 링크를 주입하고, 주소별로 중복을 제거한 뒤 `<link>` 요소 또는 `null`을 반환합니다。
- `sseHub()`：`@webc.site/rsbuild/sse.js`에서 가져오며, `{ serve, broadcast, close }`를 반환합니다. `serve(req, res)`는 SSE 응답을 담당하고, `broadcast(data = 'reload')`는 메시지를 브로드캐스트하며, `close()`는 모든 클라이언트를 종료하고 초기화합니다。
