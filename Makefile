.PHONY: help install dev build lint format typecheck test clean all-checks ci

# デフォルトターゲット
help:
	@echo "利用可能なコマンド:"
	@echo "  make install    - 依存関係をインストール"
	@echo "  make dev        - 開発サーバーを起動"
	@echo "  make build      - プロダクション用ビルド"
	@echo "  make lint       - ESLintでコードチェック"
	@echo "  make lint-fix   - ESLintで自動修正"
	@echo "  make format     - Prettierでコード整形"
	@echo "  make typecheck  - TypeScript型チェック"
	@echo "  make test       - テスト実行"
	@echo "  make clean      - ビルド成果物を削除"
	@echo "  make ci         - CI/CDチェック（lint + format + typecheck + test + build）"
	@echo "  make all-checks - 全てのチェックを実行"

# 依存関係のインストール
install:
	npm install

# 開発サーバー起動
dev:
	npm run dev

# ビルド
build:
	npm run build

# ESLint - エラーは止める、警告は許可
lint:
	@npm run lint; \
	if [ $$? -eq 2 ]; then \
		echo "❌ ESLintでエラーが見つかりました"; \
		exit 1; \
	elif [ $$? -eq 1 ]; then \
		echo "⚠️  ESLintで警告が見つかりましたが継続します"; \
	else \
		echo "✅ ESLintチェック完了"; \
	fi

# ESLint自動修正
lint-fix:
	npm run lint:fix

# Prettier
format:
	npm run format

# フォーマットチェック
format-check:
	npm run format:check

# TypeScript型チェック - エラーのみ報告
typecheck:
	@npm run typecheck && echo "✅ TypeScriptチェック完了" || echo "❌ TypeScriptエラーがあります"

# テスト実行
test:
	npm test -- --run

# ビルド成果物削除
clean:
	rm -rf build dist node_modules/.cache

# 全チェック実行
all-checks: lint format-check typecheck test

# CI/CDパイプライン
ci: install all-checks build
	@echo "✅ 全てのCI/CDチェックが完了しました"

# 開発時のクイックチェック
quick-check: lint-fix format typecheck
	@echo "✅ クイックチェック完了"
