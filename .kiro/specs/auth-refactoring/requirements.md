# Requirements Document

## Introduction

認証機能（AuthFeature）のリファクタリング。現在のuseState直接管理からZustand + useForm +
zodを活用したベストプラクティスな設計へ移行する。大きすぎるコンポーネントを分割し、保守性と可読性を向上させる。

## Glossary

- **Auth_Store**: Zustandで管理する認証フローのステートマシン
- **Auth_Screen**: 認証フローの各画面状態（login, signup, forgotPassword, resetPassword, emailSent, passwordChanged）
- **Auth_Form**: react-hook-form + zodで管理するフォーム
- **Auth_Feature**: 認証機能のメインコンポーネント

## Requirements

### Requirement 1: 認証フローのステート管理

**User Story:** As a developer, I want to manage auth flow state with Zustand, so that the state machine is predictable
and testable.

#### Acceptance Criteria

1. THE Auth_Store SHALL manage the current screen state as a discriminated union type
2. THE Auth_Store SHALL provide actions to transition between screens
3. THE Auth_Store SHALL store email for display across screens
4. THE Auth_Store SHALL reset to initial state on logout or navigation away
5. WHEN a screen transition occurs, THE Auth_Store SHALL validate the transition is allowed

### Requirement 2: フォームのzod統一

**User Story:** As a developer, I want all forms to use react-hook-form with zod validation, so that validation logic is
consistent and type-safe.

#### Acceptance Criteria

1. THE Auth_Form SHALL use zod schema for login form validation
2. THE Auth_Form SHALL use zod schema for signup form validation
3. THE Auth_Form SHALL use zod schema for forgot password form validation
4. THE Auth_Form SHALL use zod schema for reset password form validation
5. WHEN validation fails, THE Auth_Form SHALL display error messages from zod schema

### Requirement 3: コンポーネント分割

**User Story:** As a developer, I want AuthFeature to be split into smaller screen components, so that each component
has a single responsibility.

#### Acceptance Criteria

1. THE Auth_Feature SHALL render LoginScreen when screen state is "login"
2. THE Auth_Feature SHALL render SignupScreen when screen state is "signup"
3. THE Auth_Feature SHALL render ForgotPasswordModal when screen state is "forgotPassword"
4. THE Auth_Feature SHALL render ResetPasswordScreen when screen state is "resetPassword"
5. THE Auth_Feature SHALL render EmailSentScreen when screen state is "emailSent"
6. THE Auth_Feature SHALL render PasswordChangedScreen when screen state is "passwordChanged"
7. THE Auth_Feature SHALL render LinkErrorScreen when a link error is detected

### Requirement 4: useAuthフックの簡素化

**User Story:** As a developer, I want useAuth hook to be simplified by delegating state to Zustand, so that the hook
only handles actions.

#### Acceptance Criteria

1. THE useAuth hook SHALL NOT use useState for screen state management
2. THE useAuth hook SHALL use Auth_Store for screen transitions
3. THE useAuth hook SHALL provide form submission handlers
4. THE useAuth hook SHALL provide authentication actions (login, signup, google login)
5. WHEN an action succeeds, THE useAuth hook SHALL trigger appropriate screen transition via Auth_Store

### Requirement 5: 既存機能の維持

**User Story:** As a user, I want all existing auth functionality to work the same way, so that my experience is not
disrupted.

#### Acceptance Criteria

1. WHEN a user logs in with valid credentials, THE System SHALL redirect to the app
2. WHEN a user signs up, THE System SHALL show email confirmation screen
3. WHEN a user requests password reset, THE System SHALL show email sent screen
4. WHEN a user sets new password from reset link, THE System SHALL show password changed screen
5. WHEN a reset link is expired, THE System SHALL show link error screen
6. WHEN a user clicks Google login, THE System SHALL initiate OAuth flow
