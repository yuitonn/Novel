# Requirements Document

## Introduction

リロード時にSupabaseからデータが取得できなくなる問題を修正する。根本原因は、`onAuthStateChange`コールバック内でSupabase操作（プロフィール取得）を行っているため、後続のSupabase呼び出しがハングする既知のバグ（supabase/auth-js#762）に該当している。

## Glossary

- **AuthProvider**: 認証状態を管理するReact Context Provider
- **onAuthStateChange**: Supabaseの認証状態変更を監視するリスナー
- **SWR**: データフェッチングライブラリ（stale-while-revalidate）
- **RLS**: Row Level Security（Supabaseの行レベルセキュリティ）

## Requirements

### Requirement 1: onAuthStateChange内でのSupabase操作を排除

**User Story:** As a developer, I want to avoid Supabase operations inside onAuthStateChange callback, so that
subsequent Supabase calls don't hang.

#### Acceptance Criteria

1. WHEN onAuthStateChange fires, THE AuthProvider SHALL NOT call any Supabase database operations directly inside the
   callback
2. WHEN profile data is needed, THE AuthProvider SHALL defer the fetch using setTimeout or queueMicrotask
3. THE AuthProvider SHALL maintain the same functionality (user, session, profile state management)

### Requirement 2: リロード時のデータ取得が正常に動作

**User Story:** As a user, I want to reload the page and see my data, so that I don't have to re-login every time.

#### Acceptance Criteria

1. WHEN a user reloads the page with a valid session, THE System SHALL restore the session and fetch user data
2. WHEN the session is restored, THE SWR hooks SHALL successfully fetch data from Supabase
3. IF the session is invalid or expired, THEN THE System SHALL redirect to the login page

### Requirement 3: 認証状態の初期化を確実に行う

**User Story:** As a user, I want the app to quickly determine my authentication status, so that I don't see unnecessary
loading states.

#### Acceptance Criteria

1. WHEN the app starts, THE AuthProvider SHALL determine authentication status within 3 seconds
2. WHEN loading is complete, THE AuthProvider SHALL set loading to false regardless of authentication result
3. THE AuthProvider SHALL handle edge cases (network errors, invalid tokens) gracefully
