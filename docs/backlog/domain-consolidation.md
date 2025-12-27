# ドメイン定義の一元管理

## ステータス: 完了 ✅

## 概要

現在、Quadrantの色やラベルなどのドメイン定義が複数箇所に重複・分散している。
`src/domain/`に統一し、各featureからは参照のみとする。

## 現状の問題

### 1. Quadrant色定義の重複

| ファイル                            | 形式                          |
| ----------------------------------- | ----------------------------- |
| `src/domain/index.ts`               | Tailwindクラス (`bg-blue-50`) |
| `src/features/app/hobbit/domain.ts` | HEXカラー (`#FCE4EC`)         |
| `src/features/app/novel/domain.ts`  | HEXカラー (`#FCE4EC`)         |
| `src/features/app/action/domain.ts` | Tailwindクラス                |

### 2. ハードコードされた色

- `src/features/app/novel/components/NovelDetail.tsx` - ラベル色のswitch文
- その他コンポーネント内のインラインスタイル

### 3. ラベル定義の重複

- `src/domain/index.ts` - `NOVEL_LABELS`
- `src/features/app/novel/domain.ts` - `LABEL_COLORS`

## 解決方針

### 1. `src/domain/`の構造

```
src/domain/
├── index.ts           # 再エクスポート
├── quadrant.ts        # Quadrant関連の定義
├── label.ts           # ラベル関連の定義
└── colors.ts          # 色定義（HEX + Tailwind両方）
```

### 2. 色定義の統一

```typescript
// src/domain/colors.ts
export const QUADRANT_COLORS = {
  design: {
    hex: { bg: "#FCE4EC", border: "#F8BBD0", text: "#C2185B" },
    tailwind: { bg: "bg-pink-50", border: "border-pink-200", text: "text-pink-700" },
  },
  // ...
} as const;
```

### 3. 各featureのdomain.tsの役割

- feature固有のロジック・設定のみ
- 共通のQuadrant/Label定義は`src/domain/`からimport

## タスク

- [x] `src/domain/colors.ts`を作成（HEX + Tailwind両方）
- [x] `src/domain/quadrant.ts`に統合
- [x] `src/domain/label.ts`に統合
- [x] `src/features/app/hobbit/domain.ts`から共通定義を削除
- [x] `src/features/app/novel/domain.ts`から共通定義を削除
- [x] `src/features/app/action/domain.ts`から共通定義を削除
- [x] `HobbitCheckView.tsx`のローカル関数を共通化
- [x] `HobbitDot.tsx`のローカル関数を共通化
- [x] action componentsの型を`ActionQuadrantConfig`に更新
- [x] 全体のimportを更新
- [x] ビルド確認

## 影響範囲

- `src/domain/`
- `src/features/app/hobbit/`
- `src/features/app/novel/`
- `src/features/app/action/`
- `src/features/app/design/`

## 優先度

中（機能に影響なし、保守性向上）
