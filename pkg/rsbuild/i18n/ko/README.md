# @webc.site/rsbuild

Web과 [Lynx](https://lynxjs.org/) 양쪽 빌드를 통합하는 [Rsbuild](https://rsbuild.dev/) 플러그인 집합 및 개발 서버 미들웨어.

Stylus 컴파일과 컴포넌트 간 스타일 제약 검사를 마운트하고, `$i18n` 매크로를 실시간으로 변환하며, 개발 단계 언어팩 요청 인터페이스와 파일 변경 핫 리프레시를 제공하고, 컴포넌트 쇼케이스 사이트 리소스 인덱스 인터페이스를 제공합니다.

## 사용

[basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js)에서 가져온 예시:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// 쇼케이스 사이트 개발 미들웨어를 포함하는 Web Rsbuild 설정 생성
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // SSE 리로드 채널을 포함하는 Lynx Rsbuild 설정 생성
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// 컴포넌트 스타일 규칙 검증(_.styl 내 컴포넌트 간 @import 금지)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## 인터페이스

### rsbuildConf

`await rsbuildConf(opts)`로 전체 Rsbuild 설정 객체를 생성합니다:

- 공통 옵션: `cwd`, `target`(`'web'` 또는 `'lynx'`), `entry`, `out_dir`(기본값 `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Web 전용 옵션: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- `target: 'lynx'` 선택 시 [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin)을 로드하여 `@webc.site/web`, `clip.js`, `scroll.js`를 [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx)의 대응 구현으로 자동 재지정하고 `all-in-one` 번들 분할 전략을 설정합니다

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` 및 상주 이벤트 스트림 경로 `I18N_WATCH_PATH`(`'/_i18n_watch'`)가 기본 엔트리에서 내보내집니다:

- `.styl` 변환 전에 `stylCheck`를 실행합니다
- `$i18n`을 포함하는 `.js` 모듈을 변환할 때, 상위에서 컴포넌트의 `i18n/<from_lang>/_.nt`를 식별하고 `i18nTransform`을 호출합니다
- 개발 서버에 `/_i18n/<comp_key>/<lang>.js` 온디맨드 컴파일 인터페이스 및 `.nt` 파일 모니터링 SSE 푸시가 내장되어 있습니다

### stylCheck 및 stylCompile

`@webc.site/rsbuild/stylCheck.js`에서 가져옵니다:

- `stylCheck(code, file_path)`: `/_.styl`로 끝나는 모든 파일에서 `@import` 규칙이 존재하는지 검사하며, 컴포넌트 간 참조를 발견하면 구조화 오류를 throw하고 `_.js`에서 가져오라고 안내합니다
- `stylCompile(code, file_path, compress = false)`: 먼저 `stylCheck`를 실행한 뒤 [Stylus](https://stylus-lang.com/)로 순수 CSS 문자열로 컴파일합니다

### pluginLynxReload 및 lanIpFind

`@webc.site/rsbuild/lynxReload.js`에서 가져옵니다:

- `pluginLynxReload()`: `RELOAD_PATH`(`'/_webc_reload'`) SSE 엔드포인트를 등록하고, Lynx 증분 오류 없는 컴파일 이후마다 호스트 클라이언트로 `data: reload`를 푸시합니다
- `lanIpFind()`: 로컬 기기의 첫 번째 비루프백 IPv4 LAN 주소를 반환하여 모바일 기기가 QR 코드를 스캔하거나 디버깅 주소를 입력할 수 있게 합니다

### 쇼케이스 사이트 도구 및 플러그인

`@webc.site/rsbuild/site.js`에서 가져옵니다:

- `pluginSite({ cwd, ui_dir, from_lang })`: 쇼케이스 사이트 개발 모드에서 `/ls/<lang>.json` 및 `/doc/<Comp>/<lang>.md`를 인터셉트하여 컴포넌트 목록과 문서를 동적으로 반환합니다
- 보조 내보내기: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
