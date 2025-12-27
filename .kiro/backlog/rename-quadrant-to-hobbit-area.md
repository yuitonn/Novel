# Quadrant → HobbitArea リネーム

## ステータス: 完了 ✅

## 概要

`quadrant` という命名が分かりにくいため、`hobbitArea` / `area`
にリネームした。Quadrantは実質的にHobbitの属性なので、命名もそれを反映させた。

## 変更内容

### ファイル名

- `src/domain/quadrant.ts` → `src/domain/hobbitArea.ts`

### 型名

| 旧                     | 新                 |
| ---------------------- | ------------------ |
| `QuadrantType`         | `HobbitAreaType`   |
| `QuadrantConfig`       | `HobbitAreaConfig` |
| `QuadrantColors`       | `HobbitAreaColors` |
| `ActionQuadrantConfig` | `ActionAreaConfig` |

### 定数・関数名

| 旧                          | 新                            |
| --------------------------- | ----------------------------- |
| `QUADRANTS`                 | `HOBBIT_AREAS`                |
| `QUADRANT_LAYOUT`           | `HOBBIT_AREA_LAYOUT`          |
| `QUADRANT_POSITIONS`        | `HOBBIT_AREA_POSITIONS`       |
| `getQuadrantColors()`       | `getHobbitAreaColors()`       |
| `getQuadrantLabel()`        | `getHobbitAreaLabel()`        |
| `getQuadrantFromPosition()` | `getHobbitAreaFromPosition()` |
| `getActionQuadrantConfig()` | `getActionAreaConfig()`       |

### プロパティ名

| 旧                | 新            |
| ----------------- | ------------- |
| `hobbit.quadrant` | `hobbit.area` |

### DBカラム

- DBカラムは `quadrant` のまま（マイグレーション不要）
- `supabase-helpers.ts` でマッピング

## 後方互換性

旧名称は `@deprecated` としてエイリアスを残している。

## タスク

- [x] `src/types/index.ts` の `QuadrantType` を `HobbitAreaType` にリネーム
- [x] `src/domain/quadrant.ts` → `src/domain/hobbitArea.ts` にリネーム
- [x] `src/domain/index.ts` のエクスポートを更新
- [x] `src/features/app/action/domain.ts` の型・関数名を更新
- [x] 各コンポーネントのimport・参照を更新
- [x] `hobbit.quadrant` → `hobbit.area` にプロパティ名変更
- [x] ビルド確認
