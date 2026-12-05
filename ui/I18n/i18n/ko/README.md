# 다국어 전환 버튼 및 가상 스크롤 선택 팝업

`@i18n.site/lang` 언어 목록을 통합하고 `Box`와 `Scroll`을 결합하여 페이지 새로고침 없이 언어를 전환할 수 있는 경험을 제공합니다.

## 사용 예시

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## 인터페이스 설명

- 기본 내보내기 `I18n(dom, code_li, pop_dom, onPick)`：언어 아이콘 버튼을 마운트하고 `unmount()` 반환
- 명명 내보내기 `i18nOpen(pop_dom, code_li, onPick, onClose)`：언어 선택 창을 바로 표시
