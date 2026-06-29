# 02 — React.memo (컴포넌트 리렌더 건너뜀)

> 개념·구조·구현·설계 의도 상세: [`ARTIFACT.md`](./ARTIFACT.md)

## 실행

```bash
npm install
npm run dev
```

→ http://localhost:5174

## 테스트 방법

1. **BEFORE — memo 없음** / **AFTER — memo 적용** 토글 중 하나를 선택합니다.
2. `App` 패널의 **counter +1** 버튼을 여러 번 누릅니다.
3. 아래 **Layout → Main → Panel** 패널들의 "렌더" 배지를 관찰합니다.

| 모드 | counter +1 을 눌렀을 때 |
|------|------|
| BEFORE (memo 없음) | Layout · Main · Panel **전부 증가** ❌ |
| AFTER (memo 적용) | Layout · Main · Panel **그대로** ✅ |

## 이 동작으로 말하려는 것 (의도)

- React 기본 동작: **부모가 리렌더되면 자식도 전부 리렌더**됩니다. props가 안 바뀌어도 그렇습니다.
- `App`이 counter 때문에 리렌더되면 `Layout`/`Main`/`Panel`이 줄줄이 따라 리렌더됩니다.
- `memo(Component)`로 감싸면 **props가 이전과 같을 때 이전 결과를 재사용**하고 리렌더를 건너뜁니다.
- 여기서는 `Layout`에 넘기는 `memoChildren` prop이 counter가 바뀌어도 그대로이므로, memo가 비교 후 **skip**합니다. 그러면 그 아래 Main/Panel도 다시 그려지지 않습니다.

## 핵심 코드

- `src/components/Layout.jsx` — `LayoutMemo = memo(LayoutBase)`
- `src/components/Main.jsx`, `Panel.jsx` — 트리 하위 컴포넌트
- `src/App.jsx` — `memoEnabled`로 `LayoutPlain` ↔ `LayoutMemo` 교체

## 주의

- 개발 모드 `StrictMode` 때문에 리렌더되는 컴포넌트는 카운트가 2씩 올라갑니다.
- memo는 공짜가 아닙니다. **props 비교 비용**이 들기 때문에, 작은 컴포넌트 전부에 붙이면 오히려 손해입니다. 렌더 비용이 크고 props가 자주 안 바뀌는 곳에만 사용하세요.
