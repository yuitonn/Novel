# 画像表示の修正ガイド

## ✅ 修正完了

全ての画像インポートを修正しました。`figma:asset` から通常のパス指定に変更済みです。

---

## 問題の原因

`figma:asset/xxxxx.png` という特殊なインポートは、Figma Make専用の仮想モジュールスキームです。
ローカル開発環境（VSCode等）では動作しないため、画像を実際のファイルとして配置し、通常のインポートに変更する必要があります。

---

## 次のステップ：画像ファイルの配置

### 1. publicディレクトリを作成

プロジェクトルートに以下のディレクトリ構造を作成してください：

```bash
mkdir -p public/images
```

### 2. 必要な画像ファイル

以下の画像ファイルを `/public/images/` に配置してください：

| ファイル名      | 用途                        | 推奨サイズ  |
| --------------- | --------------------------- | ----------- |
| `logo.png`      | Novelロゴ                   | 400×120px   |
| `hero.png`      | Hero背景画像                | 1920×1080px |
| `projector.png` | Projectorスクリーンショット | 1200×800px  |
| `hobbit.png`    | Hobbitスクリーンショット    | 1200×800px  |
| `design.png`    | Designスクリーンショット    | 1200×800px  |
| `novel.png`     | Novelスクリーンショット     | 1200×800px  |

---

## 修正が必要なファイル一覧

### 1. `/components/pages/LandingPage.tsx`

**変更前：**

```typescript
import logoImage from 'figma:asset/d1bb135d31a04619eb3f30b6a19e3f820fab052a.png';
import projectorScreenshot from 'figma:asset/f3c743711885645a2dff4db96f4211bad0eeb3cd.png';
import hobbitScreenshot from 'figma:asset/96d6ca4f1915a47be25bf6a7f177cc0c50cef401.png';
import novelScreenshot from 'figma:asset/70a6f76752e639befe1ecfe36a614536255c96d5.png';
import designScreenshot from 'figma:asset/17b8742c8bbf07dc17dc155a1d8161c49e87b6f8.png';
import heroImage from 'figma:asset/b5705eb0bed76ddb29b1df64858959d852466086.png';
```

**変更後：**

```typescript
const logoImage = '/images/logo.png';
const projectorScreenshot = '/images/projector.png';
const hobbitScreenshot = '/images/hobbit.png';
const novelScreenshot = '/images/novel.png';
const designScreenshot = '/images/design.png';
const heroImage = '/images/hero.png';
```

### 2. `/components/pages/AuthPage.tsx`

**変更前：**

```typescript
import logoImage from 'figma:asset/d1bb135d31a04619eb3f30b6a19e3f820fab052a.png';
```

**変更後：**

```typescript
const logoImage = '/images/logo.png';
```

### 3. `/components/pages/CheckoutPage.tsx`

**変更前：**

```typescript
import logoImage from 'figma:asset/d1bb135d31a04619eb3f30b6a19e3f820fab052a.png';
```

**変更後：**

```typescript
const logoImage = '/images/logo.png';
```

### 4. `/components/pages/FeaturePages.tsx`

**変更前：**

```typescript
import logoImage from 'figma:asset/d1bb135d31a04619eb3f30b6a19e3f820fab052a.png';
```

**変更後：**

```typescript
const logoImage = '/images/logo.png';
```

### 5. `/components/pages/PricingPage.tsx`

**変更前：**

```typescript
import logoImage from 'figma:asset/d1bb135d31a04619eb3f30b6a19e3f820fab052a.png';
```

**変更後：**

```typescript
const logoImage = '/images/logo.png';
```

### 6. `/components/pages/PrivacyPolicyPage.tsx`

**変更前：**

```typescript
import logoImage from 'figma:asset/d1bb135d31a04619eb3f30b6a19e3f820fab052a.png';
```

**変更後：**

```typescript
const logoImage = '/images/logo.png';
```

### 7. `/components/pages/TermsOfServicePage.tsx`

**変更前：**

```typescript
import logoImage from 'figma:asset/d1bb135d31a04619eb3f30b6a19e3f820fab052a.png';
```

**変更後：**

```typescript
const logoImage = '/images/logo.png';
```

### 8. `/components/layout/Sidebar.tsx`

**変更前：**

```typescript
import logoImage from 'figma:asset/e77a4d28621bddba443cbc4aadd37153c10f6acb.png';
```

**変更後：**

```typescript
const logoImage = '/images/logo.png';
```

---

## 動作確認

### 1. ファイル配置の確認

```bash
# プロジェクトルートで実行
ls -la public/images/

# 以下が表示されればOK
# logo.png
# hero.png
# projector.png
# hobbit.png
# design.png
# novel.png
```

### 2. 開発サーバー起動

```bash
npm run dev
```

### 3. ブラウザで確認

http://localhost:3000 を開き、画像が表示されることを確認

---

## トラブルシューティング

### 画像が表示されない

**原因1: ファイルパスが間違っている**

```typescript
// ❌ 間違い
const logoImage = 'images/logo.png';
const logoImage = './images/logo.png';

// ✅ 正しい
const logoImage = '/images/logo.png';
```

**原因2: ファイル名が違う**

```bash
# 確認
ls public/images/logo.png

# ファイルが存在しない場合
# → ファイル名を確認し、コードと一致させる
```

**原因3: publicディレクトリがない**

```bash
# プロジェクトルートに作成
mkdir -p public/images
```

### Next.jsの場合（将来的な対応）

Next.jsでは `next/image` の使用が推奨されます：

```typescript
import Image from 'next/image';

<Image
  src="/images/logo.png"
  alt="Novel Logo"
  width={200}
  height={60}
  priority
/>
```

ただし、現在のコードは `<img>` タグなので、そのままでOKです。

---

## 画像の最適化（任意）

### 推奨サイズ

| 画像               | 推奨サイズ  | 形式        |
| ------------------ | ----------- | ----------- |
| ロゴ               | 400×120px   | PNG（透過） |
| Hero画像           | 1920×1080px | PNG/JPG     |
| スクリーンショット | 1200×800px  | PNG/JPG     |

### 圧縮ツール

- **TinyPNG**: https://tinypng.com/
- **Squoosh**: https://squoosh.app/

---

## まとめ

1. ✅ `/public/images/` ディレクトリを作成
2. ✅ 画像ファイルを配置（6-7枚）
3. ✅ 8つのファイルのインポートを修正
4. ✅ 開発サーバーを再起動
5. ✅ ブラウザで確認

これで画像が表示されるようになります！

---

**次のステップ：**
画像が表示されたら、`/docs/DEVELOPMENT_ROADMAP.md` のステップに沿って開発を進めましょう。
