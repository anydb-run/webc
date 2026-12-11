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

`rsbuildConf(opts)`가 전체 Rsbuild 구성 객체를 생성합니다:

- 공통 옵션: `cwd`, `entry`, `out_dir`(기본값 `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- 출력 및 페이지 옵션: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })` 및 이벤트 스트림 경로 `I18N_WATCH_PATH`(`'/_i18n_watch'`), 보조 함수 `compDirFind`, `devLangLoad`가 기본 진입점에서 내보냅니다:

- `.styl` 변환 전에 `stylCheck`를 실행합니다
- `$i18n`이 포함된 `.js` 모듈을 변환할 때, 가장 가까운 `i18n/<from_lang>/_.nt`를 상위로 찾아내고(`demo/` 디렉터리 경계에서 자동으로 중단하여 데모 파일이 컴포넌트 본체 용어를 경계 넘어 오용하는 것을 방지)
- 프로덕션 모드에서는 메인 번들 용어를 `manifest`를 통해 `i18nReg`로 컴파일하고, 데모 번들은 `demo_manifest`를 통해 `i18nComp`로 컴파일합니다. 개발 서버에는 `/_i18n/<comp_key>/<lang>.js` 온디맨드 컴파일 인터페이스와 `.nt` 파일 감시 SSE 푸시가 내장되어 있습니다.

### boot 및 runtimeMapBuild

`@webc.site/rsbuild/boot.js`에서 가져오기:

- `runtimeMapBuild()`：`@webc.site/i18n` 및 내장 CSS 인젝터의 실제 경로를 파싱하고, Rsbuild의 `alias`와 `dl` 빌드용 `dl_map`을 동기적으로 반환합니다.
- `i18nBootCode(opts)`: 공유 `langConf`와 `/_i18n_watch` 개발 감시 부트스트랩 코드를 생성합니다.

### stylCheck 및 stylCompile

`@webc.site/rsbuild/stylCheck.js`에서 가져옵니다:

- `stylCheck(code, file_path)`: `/_.styl`로 끝나는 모든 파일에서 `@import` 규칙이 존재하는지 검사하며, 컴포넌트 간 참조를 발견하면 구조화 오류를 throw하고 `_.js`에서 가져오라고 안내합니다
- `stylCompile(code, file_path, compress = false)`: 먼저 `stylCheck`를 실행한 뒤 [Stylus](https://stylus-lang.com/)로 순수 CSS 문자열로 컴파일합니다
