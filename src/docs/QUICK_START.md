# Novel - クイックスタートガイド

## 🚨 画像が表示されない問題の解決

GitHubからプルした後、画像が表示されない問題が発生していましたが、**全て修正済み**です。

---

## ✅ 修正完了事項

### コード修正（完了）

以下の8ファイルの画像インポートを修正しました：

1. ✅ `/components/pages/LandingPage.tsx`
2. ✅ `/components/pages/AuthPage.tsx`
3. ✅ `/components/pages/CheckoutPage.tsx`
4. ✅ `/components/pages/FeaturePages.tsx`
5. ✅ `/components/pages/PricingPage.tsx`
6. ✅ `/components/pages/PrivacyPolicyPage.tsx`
7. ✅ `/components/pages/TermsOfServicePage.tsx`
8. ✅ `/components/layout/Sidebar.tsx`

**変更内容：**

- `import xxx from 'figma:asset/xxx.png'` → `const xxx = '/images/xxx.png'`

---

## 📁 次にやること：画像ファイルの配置

### ステップ1: ディレクトリ作成

```bash
mkdir -p public/images
```

### ステップ2: 画像を配置

`/public/images/` に以下のファイルを配置してください：

```
public/
└── images/
    ├── logo.png           ← Novelロゴ
    ├── hero.png           ← Hero背景画像
    ├── projector.png      ← Projectorスクリーンショット
    ├── hobbit.png         ← Hobbitスクリーンショット
    ├── design.png         ← Designスクリーンショット
    └── novel.png          ← Novelスクリーンショット
```

### ステップ3: 画像がない場合の対処法

#### オプション1: プレースホルダーSVGを作成（推奨）

```bash
# ロゴのプレースホルダー
cat > public/images/logo.png << 'EOF'
# 実際のロゴ画像を配置するか、以下のSVGを使用
EOF
```

簡易的なロゴSVG:

```bash
# public/images/logo.svg として保存
cat > public/images/logo.svg << 'EOF'
<svg width="200" height="60" xmlns="http://www.w3.org/2000/svg">
  <text x="10" y="40" font-family="Arial, sans-serif" font-size="36" font-weight="bold" fill="#8b5cf6">
    Novel
  </text>
</svg>
EOF
```

その後、コードで `.png` を `.svg` に変更：

```typescript
const logoImage = '/images/logo.svg';
```

#### オプション2: Canvaで作成

1. https://www.canva.com/ にアクセス
2. 「ロゴ」テンプレートを選択
3. 「Novel」というテキストを追加
4. 紫〜ピンクのグラデーションを適用
5. PNG形式でダウンロード
6. `/public/images/logo.png` に配置

#### オプション3: スクリーンショットを撮る

1. アプリを起動（`npm run dev`）
2. 各画面のスクリーンショットを撮影
3. `/public/images/` に配置

---

## 🚀 起動手順

### 1. 依存関係インストール

```bash
npm install
```

### 2. 画像を配置（上記参照）

```bash
# 確認
ls public/images/
# logo.png, hero.png, projector.png, hobbit.png, design.png, novel.png
```

### 3. 開発サーバー起動

```bash
npm run dev
```

### 4. ブラウザで確認

http://localhost:3000 を開く

---

## 🐛 トラブルシューティング

### 問題1: 画像が表示されない

**確認事項：**

```bash
# 1. publicディレクトリの確認
ls -la public/images/

# 2. ファイル名の確認（大文字小文字も一致させる）
# logo.png ✅
# Logo.png ❌
# LOGO.PNG ❌

# 3. サーバーを再起動
# Ctrl+C で停止
npm run dev
```

### 問題2: エラーが出る

**Module not found エラー:**

```bash
# node_modulesを削除して再インストール
rm -rf node_modules package-lock.json
npm install
```

**TypeScriptエラー:**

```bash
# 型定義を確認
npm run type-check
```

### 問題3: ページが表示されない

```bash
# ポートが使用中の場合、別のポートで起動
PORT=3001 npm run dev
```

---

## 📚 次のステップ

### Phase 0: プロトタイプ検証（今週）

1. ✅ 画像表示の修正（完了）
2. 📝 Convexセットアップ（次のタスク）
3. 📝 認証機能の実装
4. 📝 基本的なCRUD操作

詳細は `/docs/DEVELOPMENT_ROADMAP.md` を参照

### 重要なドキュメント

- **要件定義**: `/docs/REQUIREMENTS.md`
- **開発ロードマップ**: `/docs/DEVELOPMENT_ROADMAP.md`
- **セットアップガイド**: `/docs/SETUP_GUIDE.md`
- **ビジネス戦略**: `/docs/BUSINESS_STRATEGY.md`
- **画像セットアップ**: `/docs/IMAGE_SETUP_GUIDE.md`

---

## 💡 Tips

### ダミー画像を使いたい場合

```bash
# Unsplashからダウンロード（無料）
# 検索: "app interface", "dashboard", "task management"

# または、プレースホルダーサービス
# https://placehold.co/1200x800/png
```

### 画像を圧縮したい場合

```bash
# TinyPNG（オンライン）
https://tinypng.com/

# Squoosh（オンライン）
https://squoosh.app/
```

---

## ✅ チェックリスト

- [ ] `public/images/` ディレクトリを作成
- [ ] 6つの画像ファイルを配置
- [ ] `npm install` を実行
- [ ] `npm run dev` でサーバー起動
- [ ] http://localhost:3000 で画像が表示されることを確認
- [ ] ランディングページが正常に表示される
- [ ] ログインページが正常に表示される

全てチェックできたら、開発を進めていきましょう！

---

**最終更新日: 2025年12月7日**
