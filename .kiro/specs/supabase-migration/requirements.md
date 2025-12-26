# Requirements Document

## Introduction

NovelアプリのバックエンドをSupabaseに移行する。現在はZustandでローカル状態管理のみ（データ永続化なし）。Supabaseを導入し、認証・データベース・リアルタイム同期を実現する。

## Glossary

- **Supabase**: PostgreSQLベースのBaaS（Backend as a Service）
- **Auth_System**: Supabase Authによる認証システム
- **Database**: Supabase PostgreSQLデータベース
- **RLS**: Row Level Security（行レベルセキュリティ）
- **Realtime**: Supabaseのリアルタイム同期機能

## Requirements

### Requirement 1: Supabase環境構築

**User Story:** As a developer, I want to set up Supabase infrastructure, so that I can use authentication and database
services.

#### Acceptance Criteria

1. THE System SHALL install @supabase/supabase-js package
2. THE System SHALL create Supabase client configuration in src/lib/supabase.ts
3. THE System SHALL use environment variables for Supabase URL and anon key
4. THE System SHALL provide TypeScript types for database schema

### Requirement 2: データベーススキーマ設計

**User Story:** As a developer, I want to define database schema, so that data is properly structured and secured.

#### Acceptance Criteria

1. THE Database SHALL have users table with id, email, name, created_at, updated_at columns
2. THE Database SHALL have projects table with id, user_id, name, do, created_at, updated_at columns
3. THE Database SHALL have hobbits table with id, project_id, title, description, quadrant, has_design, is_left,
   left_to_note, status, position, check_items, created_at, updated_at columns
4. THE Database SHALL have designs table with id, hobbit_id, title, description, items, created_at, updated_at columns
5. THE Database SHALL have novels table with id, hobbit_id, design_id, label, note, content, is_published, published_at,
   created_at, updated_at columns
6. THE Database SHALL enforce foreign key relationships between tables
7. THE Database SHALL enable RLS on all tables
8. THE Database SHALL create RLS policies to allow users to access only their own data

### Requirement 3: 認証機能実装

**User Story:** As a user, I want to sign up and log in, so that my data is saved and secure.

#### Acceptance Criteria

1. WHEN a user signs up with email and password, THE Auth_System SHALL create a new user account
2. WHEN a user logs in with valid credentials, THE Auth_System SHALL return a session
3. WHEN a user logs out, THE Auth_System SHALL clear the session
4. WHEN a session expires, THE Auth_System SHALL automatically refresh the token
5. THE Auth_System SHALL provide useAuth hook with user, session, signUp, signIn, signOut methods
6. IF authentication fails, THEN THE Auth_System SHALL return a descriptive error message

### Requirement 4: データ操作フック移行

**User Story:** As a developer, I want to migrate data hooks to use Supabase, so that data is persisted to the database.

#### Acceptance Criteria

1. THE useProjects hook SHALL fetch projects from Supabase for the authenticated user
2. THE useProjects hook SHALL create, update, delete projects in Supabase
3. THE useHobbits hook SHALL fetch hobbits from Supabase filtered by project_id
4. THE useHobbits hook SHALL create, update, delete hobbits in Supabase
5. THE useDesigns hook SHALL fetch designs from Supabase filtered by hobbit_id
6. THE useDesigns hook SHALL create, update, delete designs in Supabase
7. THE useNovels hook SHALL fetch novels from Supabase filtered by hobbit_id
8. THE useNovels hook SHALL create, update, delete novels in Supabase
9. WHEN data is mutated, THE System SHALL update local state optimistically

### Requirement 5: 認証ガード更新

**User Story:** As a user, I want protected routes to require authentication, so that my data is secure.

#### Acceptance Criteria

1. WHEN an unauthenticated user accesses a protected route, THE AuthGuard SHALL redirect to /auth
2. WHEN an authenticated user accesses /auth, THE AuthGuard SHALL redirect to /projects
3. THE AuthGuard SHALL show loading state while checking authentication
4. THE AuthGuard SHALL use Supabase session for authentication check

### Requirement 6: エラーハンドリング

**User Story:** As a user, I want clear error messages, so that I know what went wrong.

#### Acceptance Criteria

1. WHEN a database operation fails, THE System SHALL display a toast notification with error message
2. WHEN network is unavailable, THE System SHALL display offline indicator
3. THE System SHALL log errors to console in development mode
4. IF a mutation fails, THEN THE System SHALL rollback optimistic update

### Requirement 7: 既存UIの維持

**User Story:** As a user, I want the app to look and work the same, so that my workflow is not disrupted.

#### Acceptance Criteria

1. THE System SHALL not change any UI components or styling
2. THE System SHALL maintain all existing navigation flows
3. THE System SHALL preserve all existing feature functionality
