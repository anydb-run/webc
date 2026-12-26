# 다국어 전환 버튼 및 가상 스크롤 선택 팝업

`@i18n.site/lang` 언어 목록을 통합하고 `Box`와 `Scroll`을 결합하여 페이지 새로고침 없이 언어를 전환할 수 있는 경험을 제공합니다.

버튼을 클릭하면 먼저 `Load`가 팝업된 후 언어 목록과 스크롤 컴포넌트가 로드됩니다. 대기 중에는 닫을 수 있으며, 로딩에 실패할 경우 팝업 내에서 다시 시도할 수 있습니다.

## 연동 핵심 사항

사용자 정의 애플리케이션 진입점에서는 먼저 `ui/$i18n/_.js`에서 `init(lang_li, from_lang, initial)`을 가져와 호출합니다. `I18n(dom)`은 기본적으로 런타임 언어 목록을 사용합니다. `code_li`를 지정하면 범위를 제한할 수 있습니다. 선택 시 컴포넌트는 먼저 `setLang(code)`를 호출한 다음 선택적 `onPick(code)`를 실행하므로, 이 지점에서 주소를 업데이트하는 데 적합합니다.

## 사용 예시

```js
const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## 인터페이스 설명

- 기본 내보내기 `I18n(dom, code_li, pop_dom, onPick)`：언어 아이콘 버튼을 마운트하고 `unmount()` 반환
- 명명된 내보내기 `i18nOpen(pop_dom, code_li, onPick, onClose)`는 언어 선택 창을 바로 팝업하고 닫기 함수를 반환합니다. 예: `const close = i18nOpen(document.body, ['zh', 'en'], onPick)`.
