# Requirements Document

## Introduction

features/ディレクトリの構造を整理し、関連機能のグルーピング、コンポーネントの責務分離、一貫したディレクトリ構造を実現する。

## Glossary

- **Feature**: 特定のビジネス機能を実現するコンポーネント群
- **Marketing_Module**: ランディング、料金、決済、法務など、マーケティング・販売に関連する機能群
- **App_Module**: アプリケーション本体の機能群（プロジェクト、Hobbit、Design、Action、Novel、設定）
- **Entry_Component**: featureのメインコンポーネント（外部からのエントリーポイント）
- **Internal_Component**: feature内部でのみ使用されるコンポーネント

## Requirements

### Requirement 1: Marketing機能のグルーピング

**User Story:** As a 開発者, I want マーケティング関連機能を一つのモジュールにまとめたい, so
that 関連コードの発見性と保守性が向上する

#### Acceptance Criteria

1. THE System SHALL landing、pricing、checkout、legalをmarketing/配下に移動する
2. THE System SHALL 各サブfeatureの既存構造（hooks、schemas、**tests**）を維持する
3. THE System SHALL marketing/index.tsで全サブfeatureをre-exportする

### Requirement 2: App機能の整理

**User Story:** As a 開発者, I want アプリ本体の機能を整理したい, so that 機能間の関係性が明確になる

#### Acceptance Criteria

1. THE System SHALL project、hobbit、design、action、novel、settingsをapp/配下に移動する
2. THE System SHALL 各featureの既存構造を維持する
3. THE System SHALL app/index.tsで全サブfeatureをre-exportする

### Requirement 3: コンポーネントの責務分離

**User Story:** As a 開発者, I want 各featureのコンポーネント構造を統一したい, so that コードの予測可能性が向上する

#### Acceptance Criteria

1. WHEN featureに複数のコンポーネントがある場合 THEN THE System SHALL
   components/ディレクトリに内部コンポーネントを配置する
2. THE System SHALL メインコンポーネント（FeatureName.tsx）をfeatureルートに配置する
3. THE System SHALL index.tsで外部公開するコンポーネントのみをexportする

### Requirement 4: ActionViewのリファクタリング

**User Story:** As a 開発者, I want ActionViewの巨大なコンポーネントを分割したい, so that 保守性とテスト容易性が向上する

#### Acceptance Criteria

1. THE System SHALL ActionViewからUI部品を抽出してcomponents/に配置する
2. THE System SHALL ロジックをカスタムフック（useAction.ts）に抽出する
3. THE System SHALL 象限ごとの設定をconstants.tsに抽出する

### Requirement 5: Novelのコンポーネント整理

**User Story:** As a 開発者, I want Novelの複数コンポーネントを整理したい, so that 親子関係が明確になる

#### Acceptance Criteria

1. THE System SHALL NovelView.tsxをメインコンポーネントとして維持する
2. THE System SHALL NovelDetail.tsx、NovelLabelModal.tsxをcomponents/に移動する
3. THE System SHALL index.tsで外部公開が必要なコンポーネントのみをexportする

### Requirement 6: インポートパスの更新

**User Story:** As a 開発者, I want 全てのインポートパスを新構造に合わせて更新したい, so that ビルドエラーが発生しない

#### Acceptance Criteria

1. WHEN ファイルが移動された場合 THEN THE System SHALL 全ての参照元のインポートパスを更新する
2. THE System SHALL ビルドが成功することを確認する
3. THE System SHALL 既存のテストが全てパスすることを確認する

### Requirement 7: Auth機能の維持

**User Story:** As a 開発者, I want Auth機能は独立性が高いため現在の位置を維持したい, so that 認証機能の独立性が保たれる

#### Acceptance Criteria

1. THE System SHALL auth/をfeatures/直下に維持する
2. THE System SHALL auth/の内部構造は変更しない
