# ESLint エラー・警告 対処ガイド

このドキュメントでは、プロジェクトで発生した代表的なESLintエラー・警告とその対処法をまとめています。

---

## 1. `@typescript-eslint/no-unused-vars` - 未使用変数

### エラー例

```
'selectedProject' is defined but never used
'isPublished' is defined but never used
```

### 原因

定義した変数・引数・関数が実際に使用されていない。

### 対処法

- 不要なら削除する
- 将来使う予定なら `_` プレフィックスを付ける（例: `_selectedProject`）
- インターフェースから削除してpropsを受け取らないようにする

```tsx
// ❌ Before
function Header({ currentView, selectedProject, onAddClick }) { ... }

// ✅ After（使わないなら削除）
function Header({ currentView, onAddClick }) { ... }
```

---

## 2. `@typescript-eslint/no-explicit-any` - any型の使用

### エラー例

```
Unexpected any. Specify a different type
```

### 原因

型安全性を損なう `any` 型を使用している。

### 対処法

具体的な型を指定する。

```tsx
// ❌ Before
register: ReturnType<UseFormReturn<any>["register"]>;

// ✅ After
register: ReturnType<UseFormReturn<LoginFormData | SignupFormData>["register"]>;
```

---

## 3. `react-refresh/only-export-components` - Fast Refresh警告

### エラー例

```
Fast refresh only works when a file only exports components.
Use a new file to share constants or functions between components
```

### 原因

Reactコンポーネントと定数・関数を同じファイルからエクスポートしている。Fast Refreshが正しく動作しなくなる。

### 対処法

- ファイルを分割する（推奨）
- または `eslint-disable` コメントで抑制

```tsx
// ✅ ファイル先頭でdisable
/* eslint-disable react-refresh/only-export-components */

export { SWRProvider };
export const swrKeys = { ... };
```

---

## 4. `react-hooks/exhaustive-deps` - 依存配列の問題

### エラー例

```
The 'designs' logical expression could make the dependencies of useCallback Hook change on every render.
To fix this, wrap the initialization of 'designs' in its own useMemo() Hook
```

### 原因

`useCallback` の依存配列に含まれる値が毎レンダリングで新しい参照になる。

### 対処法

`useMemo` でメモ化する。

```tsx
// ❌ Before
const designs = data ?? [];

// ✅ After
const designs = useMemo(() => data ?? [], [data]);
```

---

## 5. `react-hooks/incompatible-library` - 互換性のないライブラリ

### エラー例

```
React Hook Form's `useForm()` API returns a `watch()` function which cannot be memoized safely.
```

### 原因

React Hook Formの `watch()` はReact Compilerと互換性がない。

### 対処法

ライブラリの制約なので `eslint-disable` で抑制する。

```tsx
const area = watch("area"); // eslint-disable-line react-hooks/incompatible-library
```

---

## 6. `jsx-a11y/click-events-have-key-events` - アクセシビリティ

### エラー例

```
Definition for rule 'jsx-a11y/click-events-have-key-events' was not found
```

### 原因

クリックイベントにキーボード操作のサポートがない。

### 対処法

`onKeyDown` ハンドラと適切なrole属性を追加する。

```tsx
// ❌ Before
<div onClick={handleClick}>

// ✅ After
<div
  onClick={handleClick}
  onKeyDown={(e) => e.key === "Enter" && handleClick()}
  role="button"
  tabIndex={0}
>
```

---

## 7. `jsx-a11y/no-static-element-interactions` - 静的要素のインタラクション

### エラー例

```
Definition for rule 'jsx-a11y/no-static-element-interactions' was not found
```

### 原因

`<div>` などの静的要素にイベントハンドラを付けている。

### 対処法

適切なrole属性を追加するか、`<button>` を使用する。

```tsx
// ❌ Before
<div onClick={handleClick}>

// ✅ After
<div
  onClick={handleClick}
  role="dialog"
  aria-modal="true"
>
```

---

## 8. 未使用の `prev` パラメータ（setState関数内）

### エラー例

```
'prev' is defined but never used
```

### 原因

`setState` のコールバックで前の状態を受け取っているが使用していない。

### 対処法

使わないなら引数を削除する。

```tsx
// ❌ Before
setOpenModals((prev) => {
  const newState = { ...initialState };
  return newState;
});

// ✅ After
setOpenModals(() => {
  const newState = { ...initialState };
  return newState;
});
```

---

## 9. 未使用のインポート

### エラー例

```
'Share2' is defined but never used
```

### 原因

インポートしたモジュールが実際に使用されていない。

### 対処法

不要なインポートを削除する。

```tsx
// ❌ Before
import { Save, Share2, Tag } from "lucide-react";

// ✅ After（Share2を使っていないなら削除）
import { Save, Tag } from "lucide-react";
```

---

## 10. 未使用のeslint-disableディレクティブ

### エラー例

```
Unused eslint-disable directive (no problems were reported from 'react-hooks/incompatible-library')
```

### 原因

`eslint-disable` コメントを付けたが、実際にはその警告が発生していない。

### 対処法

不要な `eslint-disable` コメントを削除する。

```tsx
// ❌ Before（警告が出ていないのにdisableしている）
const designs = watch("designs"); // eslint-disable-line react-hooks/incompatible-library

// ✅ After
const designs = watch("designs");
```

---

## まとめ

| カテゴリ         | 主な対処法                         |
| ---------------- | ---------------------------------- |
| 未使用変数       | 削除 or `_` プレフィックス         |
| any型            | 具体的な型を指定                   |
| Fast Refresh     | ファイル分割 or eslint-disable     |
| 依存配列         | useMemoでメモ化                    |
| アクセシビリティ | role属性・キーボードイベント追加   |
| ライブラリ互換性 | eslint-disable（やむを得ない場合） |
