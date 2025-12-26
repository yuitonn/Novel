# Design Document

## Overview

認証機能をZustand + react-hook-form +
zodを活用したベストプラクティスな設計にリファクタリングする。ステートマシンパターンで画面遷移を管理し、コンポーネントを責務ごとに分割する。

## Architecture

```mermaid
graph TB
    subgraph "State Management"
        AuthStore[Auth Store - Zustand]
        AuthContext[Auth Context - Supabase]
    end

    subgraph "Components"
        AuthFeature[AuthFeature]
        LoginScreen[LoginScreen]
        SignupScreen[SignupScreen]
        ForgotPasswordModal[ForgotPasswordModal]
        ResetPasswordScreen[ResetPasswordScreen]
        EmailSentScreen[EmailSentScreen]
        PasswordChangedScreen[PasswordChangedScreen]
        LinkErrorScreen[LinkErrorScreen]
    end

    subgraph "Forms"
        LoginForm[LoginForm - useForm]
        SignupForm[SignupForm - useForm]
        ForgotPasswordForm[ForgotPasswordForm - useForm]
        ResetPasswordForm[ResetPasswordForm - useForm]
    end

    AuthFeature --> AuthStore
    AuthFeature --> LoginScreen
    AuthFeature --> SignupScreen
    AuthFeature --> ForgotPasswordModal
    AuthFeature --> ResetPasswordScreen
    AuthFeature --> EmailSentScreen
    AuthFeature --> PasswordChangedScreen
    AuthFeature --> LinkErrorScreen

    LoginScreen --> LoginForm
    SignupScreen --> SignupForm
    ForgotPasswordModal --> ForgotPasswordForm
    ResetPasswordScreen --> ResetPasswordForm

    LoginScreen --> AuthContext
    SignupScreen --> AuthContext
    ResetPasswordScreen --> AuthContext
```

## Components and Interfaces

### Auth Store (Zustand)

```typescript
// src/stores/authStore.ts

type AuthScreen =
  | { type: 'login' }
  | { type: 'signup' }
  | { type: 'forgotPassword' }
  | { type: 'resetPassword' }
  | { type: 'emailSent'; email: string; purpose: 'signup' | 'reset' }
  | { type: 'passwordChanged'; email: string }
  | { type: 'linkError'; message: string };

interface AuthState {
  screen: AuthScreen;
  isSubmitting: boolean;

  // Actions
  setScreen: (screen: AuthScreen) => void;
  goToLogin: () => void;
  goToSignup: () => void;
  goToForgotPassword: () => void;
  goToResetPassword: () => void;
  showEmailSent: (email: string, purpose: 'signup' | 'reset') => void;
  showPasswordChanged: (email: string) => void;
  showLinkError: (message: string) => void;
  setSubmitting: (isSubmitting: boolean) => void;
  reset: () => void;
}
```

### Zod Schemas

```typescript
// src/features/auth/schemas/authSchema.ts

export const loginSchema = z.object({
  email: z.string().email("有効なメールアドレスを入力してください"),
  password: z.string().min(8, "パスワードは8文字以上で入力してください"),
});

export const signupSchema = z.object({
  name: z.string().min(1, "お名前を入力してください"),
  email: z.string().email("有効なメールアドレスを入力してください"),
  password: z.string().min(8, "パスワードは8文字以上で入力してください"),
});

export const forgotPasswordSchema = z.object({
  email: z.string().email("有効なメールアドレスを入力してください"),
});

export const resetPasswordSchema = z.object({
  password: z.string().min(8, "パスワードは8文字以上で入力してください"),
  confirmPassword: z.string().min(8, "パスワードは8文字以上で入力してください"),
}).refine((data) => data.password === data.confirmPassword, {
  message: "パスワードが一致しません",
  path: ["confirmPassword"],
});
```

### Screen Components

```typescript
// src/features/auth/components/screens/LoginScreen.tsx
interface LoginScreenProps {
  onSwitchToSignup: () => void;
  onForgotPassword: () => void;
  onBack: () => void;
}

// src/features/auth/components/screens/SignupScreen.tsx
interface SignupScreenProps {
  onSwitchToLogin: () => void;
  onBack: () => void;
}

// src/features/auth/components/screens/ForgotPasswordModal.tsx
interface ForgotPasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultEmail?: string;
}

// src/features/auth/components/screens/ResetPasswordScreen.tsx
interface ResetPasswordScreenProps {
  onRetry: () => void;
}

// src/features/auth/components/screens/EmailSentScreen.tsx
interface EmailSentScreenProps {
  email: string;
  purpose: 'signup' | 'reset';
  onGoToLogin: () => void;
}

// src/features/auth/components/screens/PasswordChangedScreen.tsx
interface PasswordChangedScreenProps {
  email: string;
  onGoToApp: () => void;
}

// src/features/auth/components/screens/LinkErrorScreen.tsx
interface LinkErrorScreenProps {
  message: string;
  onRetry: () => void;
}
```

### useAuth Hook (Simplified)

```typescript
// src/features/auth/hooks/useAuth.ts

export const useAuth = () => {
  const authStore = useAuthStore();
  const { signIn, signUp, signInWithGoogle, resetPassword } = useSupabaseAuth();

  const handleLogin = async (data: LoginFormData) => {
    authStore.setSubmitting(true);
    try {
      await signIn(data.email, data.password);
      // Redirect handled by auth context
    } catch (error) {
      // Handle error
    } finally {
      authStore.setSubmitting(false);
    }
  };

  // ... other handlers

  return {
    screen: authStore.screen,
    isSubmitting: authStore.isSubmitting,
    handleLogin,
    handleSignup,
    handleGoogleLogin,
    handleForgotPassword,
    handleResetPassword,
    goToLogin: authStore.goToLogin,
    goToSignup: authStore.goToSignup,
    // ... other actions
  };
};
```

## Data Models

### Auth Screen State Machine

```
┌─────────┐     ┌─────────┐
│  login  │◄───►│ signup  │
└────┬────┘     └────┬────┘
     │               │
     ▼               ▼
┌────────────┐  ┌───────────┐
│forgotPass- │  │ emailSent │
│   word     │  │ (signup)  │
└─────┬──────┘  └───────────┘
      │
      ▼
┌───────────┐
│ emailSent │
│  (reset)  │
└───────────┘
      │
      ▼ (from email link)
┌─────────────┐
│resetPassword│
└──────┬──────┘
       │
       ▼
┌─────────────────┐
│passwordChanged  │
└─────────────────┘

┌───────────┐
│ linkError │ (from invalid/expired link)
└───────────┘
```

## Correctness Properties

_A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a
formal statement about what the system should do. Properties serve as the bridge between human-readable specifications
and machine-verifiable correctness guarantees._

### Property 1: Auth Store State Consistency

_For any_ Auth_Store instance and any sequence of valid screen transitions, the store's screen state SHALL always be a
valid discriminated union type with the correct structure for that screen type.

**Validates: Requirements 1.1, 1.2**

### Property 2: Screen Transition Preserves Required Data

_For any_ screen transition to emailSent or passwordChanged, the email parameter SHALL be preserved and accessible in
the resulting screen state.

**Validates: Requirements 1.3**

### Property 3: Store Reset Idempotence

_For any_ Auth_Store state, calling reset() SHALL return the store to the initial login screen state, and calling
reset() multiple times SHALL produce the same result.

**Validates: Requirements 1.4**

### Property 4: Action Success Triggers Correct Transition

_For any_ successful authentication action (signup, password reset request, password update), the Auth_Store screen
SHALL transition to the appropriate next screen state.

**Validates: Requirements 1.5, 4.5, 5.2, 5.3, 5.4, 5.5**

## Error Handling

### Authentication Errors

- Invalid credentials: Display error message on login form
- Email already registered: Display error message on signup form
- Network errors: Display toast notification
- Session expired: Redirect to login with message
- Invalid/expired reset link: Show LinkErrorScreen

### Form Validation Errors

- All validation errors handled by zod schemas
- Error messages displayed inline with form fields
- Form submission blocked until validation passes

## Testing Strategy

### Unit Tests

- Auth Store: Test all state transitions and actions
- Zod Schemas: Test validation rules and error messages
- Screen Components: Test rendering with different props

### Property-Based Tests

- Auth Store state machine: Generate random transition sequences, verify state consistency
- Reset idempotence: Generate random states, verify reset produces consistent result

### Integration Tests

- Full auth flow: Login → App redirect
- Signup flow: Signup → Email sent screen
- Password reset flow: Request → Email sent → Reset → Password changed

### Test Configuration

- Property tests: Minimum 100 iterations using fast-check
- Tag format: **Feature: auth-refactoring, Property {number}: {property_text}**
