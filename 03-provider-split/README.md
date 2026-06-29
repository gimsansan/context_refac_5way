# 03 — Provider 분리 (코드 정리)

> 개념·구조·구현·설계 의도 상세: [`ARTIFACT.md`](./ARTIFACT.md)

> ⚠️ 이 기법은 **렌더링 최적화가 아니라 코드 구조 정리**입니다. 04·05와 목적이 다르지만, 5가지 세트를 유지하기 위해 포함했습니다.

## 실행

```bash
npm install
npm run dev
```

→ http://localhost:5175

## 테스트 방법

1. 상단 **파일 구조 비교** 패널에서 BEFORE(한 파일) vs AFTER(분리) 구조를 봅니다.
2. 아래 **Layout** 패널의 **theme 토글** 버튼을 눌러 light ↔ dark 전환을 확인합니다.
3. 배경색(`data-theme`)이 바뀌고, "현재 theme" 배지가 갱신되는지 확인합니다.

> 렌더 카운트 배지는 없습니다. 이 예제는 성능이 아니라 **동작은 같은데 코드가 어떻게 정리되는지**를 보여주기 때문입니다.

## 이 동작으로 말하려는 것 (의도)

- BEFORE: `App.jsx` 한 파일에 `theme` state, `useMemo`, `Provider`, `data-theme`, UI가 전부 모여 있어 복잡합니다.
- AFTER: theme 관련 로직을 **`ThemeProvider.jsx`로 분리**하고, `App.jsx`는 `<ThemeProvider>`로 감싸기만 합니다.
- **동작·성능은 완전히 동일**합니다. 달라지는 건 가독성과 재사용성뿐입니다.
- Context 로직이 커지거나 여러 곳에서 재사용할 때 이렇게 분리하면 읽고 유지하기 쉬워집니다.

## 핵심 코드

- `src/providers/ThemeProvider.jsx` — state + useMemo + Provider + data-theme (분리된 로직)
- `src/App.jsx` — `ThemeProvider`로 감싸기만
- `src/components/Layout.jsx` — UI 담당, `useTheme()`로 소비
- `src/context/ThemeContext.jsx` — Context + `useTheme` 훅

## 주의

- 이 패턴은 **리렌더 횟수를 줄이지 않습니다.** 최적화가 필요하면 01·02·04·05를 보세요.
