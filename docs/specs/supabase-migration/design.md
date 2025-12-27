# Design Document

## Overview

NovelアプリのバックエンドをSupabaseに移行する設計。現在のZustand状態管理を維持しつつ、Supabaseをデータ永続化層として追加する。

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        React App                            │
├─────────────────────────────────────────────────────────────┤
│  Features (UI Components)                                   │
│  ├── HobbitFeature, DesignFeature, NovelFeature, etc.      │
│  └── AuthFeature (updated)                                  │
├─────────────────────────────────────────────────────────────┤
│  Custom Hooks (Data Layer)                                  │
│  ├── useAuth (Supabase Auth)                               │
│  ├── useProjects (Supabase + Zustand)                      │
│  ├── useHobbits (Supabase + Zustand)                       │
│  ├── useDesigns (Supabase + Zustand)                       │
│  └── useNovels (Supabase + Zustand)                        │
├─────────────────────────────────────────────────────────────┤
│  Zustand Store (Local State Cache)                          │
│  └── appStore.ts (optimistic updates)                       │
├─────────────────────────────────────────────────────────────┤
│  Supabase Client                                            │
│  └── src/lib/supabase.ts                                    │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      Supabase                               │
├─────────────────────────────────────────────────────────────┤
│  Auth (Email/Password)                                      │
├─────────────────────────────────────────────────────────────┤
│  PostgreSQL Database                                        │
│  ├── users                                                  │
│  ├── projects                                               │
│  ├── hobbits                                                │
│  ├── designs                                                │
│  └── novels                                                 │
├─────────────────────────────────────────────────────────────┤
│  Row Level Security (RLS)                                   │
│  └── user_id based policies                                 │
└─────────────────────────────────────────────────────────────┘
```

## Components and Interfaces

### Supabase Client

```typescript
// src/lib/supabase.ts
import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/types/database';

const abaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey);
```

### Auth Context

```typescript
// src/lib/auth-context.tsx
import { createContext, useContext, useEffect, useState } from 'react';
import type { User, Session } from '@supabase/supabase-js';
import { supabase } from './supabase';

type AuthContextType = {
  user: User | null;
  session: Session | null;
  loading: boolean;
  signUp: (email: string, password: string, name: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);
        setUser(session?.user ?? null);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  const signUp = async (email: string, password: string, name: string) => {
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { name } },
    });
    if (error) throw error;
  };

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
  };

  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  };

  return (
    <AuthContext.Provider value={{ user, session, loading, signUp, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useSupabaseAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useSupabaseAuth must be used within AuthProvider');
  return context;
};
```

### Data Hooks Pattern

```typescript
// src/features/app/project/hooks/useProjects.ts
import { useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { useSupabaseAuth } from '@/lib/auth-context';
import { useAppStore } from '@/stores/appStore';
import { toast } from 'sonner';
import type { Project } from '@/types';

export function useProjects() {
  const { user } = useSupabaseAuth();
  const { projects, setProjects, addProject, updateProject, deleteProject } = useAppStore();

  // Fetch projects on mount
  useEffect(() => {
    if (!user) return;

    const fetchProjects = async () => {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) {
        toast.error('プロジェクトの取得に失敗しました');
        return;
      }

      setProjects(data.map(mapDbToProject));
    };

    fetchProjects();
  }, [user, setProjects]);

  const createProject = async (name: string, doText: string) => {
    if (!user) return;

    // Optimistic update
    const tempId = crypto.randomUUID();
    const newProject: Project = {
      id: tempId,
      name,
      do: doText,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    addProject(newProject);

    // Persist to Supabase
    const { data, error } = await supabase
      .from('projects')
      .insert({ user_id: user.id, name, do: doText })
      .select()
      .single();

    if (error) {
      deleteProject(tempId); // Rollback
      toast.error('プロジェクトの作成に失敗しました');
      return;
    }

    // Update with real ID
    deleteProject(tempId);
    addProject(mapDbToProject(data));
  };

  // ... update, delete methods similar pattern

  return { projects, createProject, updateProject: updateProjectFn, deleteProject: deleteProjectFn };
}
```

## Data Models

### Database Schema (SQL)

```sql
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table (extends Supabase auth.users)
CREATE TABLE public.users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  name TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Projects table
CREATE TABLE public.projects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  do TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Hobbits table
CREATE TABLE public.hobbits (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  quadrant TEXT NOT NULL CHECK (quadrant IN ('design', 'action', 'hold_delete', 'leave_action')),
  has_design BOOLEAN DEFAULT FALSE,
  is_left BOOLEAN DEFAULT FALSE,
  left_to_note TEXT,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'completed', 'deleted', 'released')),
  position JSONB,
  check_items JSONB DEFAULT '[]',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Designs table
CREATE TABLE public.designs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  hobbit_id UUID NOT NULL REFERENCES public.hobbits(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  items JSONB DEFAULT '[]',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Novels table
CREATE TABLE public.novels (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  hobbit_id UUID NOT NULL REFERENCES public.hobbits(id) ON DELETE CASCADE,
  design_id UUID REFERENCES public.designs(id) ON DELETE SET NULL,
  label TEXT NOT NULL CHECK (label IN ('学んだ', '挑戦', 'リトライ', '分析', '達成', '感謝')),
  note TEXT,
  content TEXT,
  is_published BOOLEAN DEFAULT FALSE,
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_projects_user_id ON public.projects(user_id);
CREATE INDEX idx_hobbits_project_id ON public.hobbits(project_id);
CREATE INDEX idx_designs_hobbit_id ON public.designs(hobbit_id);
CREATE INDEX idx_novels_hobbit_id ON public.novels(hobbit_id);
```

### Row Level Security (RLS)

```sql
-- Enable RLS
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hobbits ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.designs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.novels ENABLE ROW LEVEL SECURITY;

-- Users policies
CREATE POLICY "Users can view own profile"
  ON public.users FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON public.users FOR UPDATE
  USING (auth.uid() = id);

-- Projects policies
CREATE POLICY "Users can view own projects"
  ON public.projects FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own projects"
  ON public.projects FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own projects"
  ON public.projects FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own projects"
  ON public.projects FOR DELETE
  USING (auth.uid() = user_id);

-- Hobbits policies (via project ownership)
CREATE POLICY "Users can view own hobbits"
  ON public.hobbits FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.projects
      WHERE projects.id = hobbits.project_id
      AND projects.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create hobbits in own projects"
  ON public.hobbits FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.projects
      WHERE projects.id = project_id
      AND projects.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update own hobbits"
  ON public.hobbits FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM public.projects
      WHERE projects.id = hobbits.project_id
      AND projects.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete own hobbits"
  ON public.hobbits FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM public.projects
      WHERE projects.id = hobbits.project_id
      AND projects.user_id = auth.uid()
    )
  );

-- Designs policies (via hobbit -> project ownership)
CREATE POLICY "Users can view own designs"
  ON public.designs FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.hobbits
      JOIN public.projects ON projects.id = hobbits.project_id
      WHERE hobbits.id = designs.hobbit_id
      AND projects.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create designs in own hobbits"
  ON public.designs FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.hobbits
      JOIN public.projects ON projects.id = hobbits.project_id
      WHERE hobbits.id = hobbit_id
      AND projects.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update own designs"
  ON public.designs FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM public.hobbits
      JOIN public.projects ON projects.id = hobbits.project_id
      WHERE hobbits.id = designs.hobbit_id
      AND projects.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete own designs"
  ON public.designs FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM public.hobbits
      JOIN public.projects ON projects.id = hobbits.project_id
      WHERE hobbits.id = designs.hobbit_id
      AND projects.user_id = auth.uid()
    )
  );

-- Novels policies (via hobbit -> project ownership)
CREATE POLICY "Users can view own novels"
  ON public.novels FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.hobbits
      JOIN public.projects ON projects.id = hobbits.project_id
      WHERE hobbits.id = novels.hobbit_id
      AND projects.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create novels in own hobbits"
  ON public.novels FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.hobbits
      JOIN public.projects ON projects.id = hobbits.project_id
      WHERE hobbits.id = hobbit_id
      AND projects.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update own novels"
  ON public.novels FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM public.hobbits
      JOIN public.projects ON projects.id = hobbits.project_id
      WHERE hobbits.id = novels.hobbit_id
      AND projects.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete own novels"
  ON public.novels FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM public.hobbits
      JOIN public.projects ON projects.id = hobbits.project_id
      WHERE hobbits.id = novels.hobbit_id
      AND projects.user_id = auth.uid()
    )
  );
```

### TypeScript Types

```typescript
// src/types/database.ts
export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          name: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          name: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          email?: string;
          name?: string;
          updated_at?: string;
        };
      };
      projects: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          do: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          name: string;
          do: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          name?: string;
          do?: string;
          updated_at?: string;
        };
      };
      hobbits: {
        Row: {
          id: string;
          project_id: string;
          title: string;
          description: string | null;
          quadrant: 'design' | 'action' | 'hold_delete' | 'leave_action';
          has_design: boolean;
          is_left: boolean;
          left_to_note: string | null;
          status: 'active' | 'completed' | 'deleted' | 'released';
          position: { x: number; y: number } | null;
          check_items: Array<{ id: string; title: string; completed: boolean; createdAt: number }>;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          project_id: string;
          title: string;
          description?: string | null;
          quadrant: 'design' | 'action' | 'hold_delete' | 'leave_action';
          has_design?: boolean;
          is_left?: boolean;
          left_to_note?: string | null;
          status?: 'active' | 'completed' | 'deleted' | 'released';
          position?: { x: number; y: number } | null;
          check_items?: Array<{ id: string; title: string; completed: boolean; createdAt: number }>;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          title?: string;
          description?: string | null;
          quadrant?: 'design' | 'action' | 'hold_delete' | 'leave_action';
          has_design?: boolean;
          is_left?: boolean;
          left_to_note?: string | null;
          status?: 'active' | 'completed' | 'deleted' | 'released';
          position?: { x: number; y: number } | null;
          check_items?: Array<{ id: string; title: string; completed: boolean; createdAt: number }>;
          updated_at?: string;
        };
      };
      designs: {
        Row: {
          id: string;
          hobbit_id: string;
          title: string;
          description: string | null;
          items: Array<{ id: string; title: string; order: number; completed: boolean; createdAt: number; updatedAt: number }>;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          hobbit_id: string;
          title: string;
          description?: string | null;
          items?: Array<{ id: string; title: string; order: number; completed: boolean; createdAt: number; updatedAt: number }>;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          title?: string;
          description?: string | null;
          items?: Array<{ id: string; title: string; order: number; completed: boolean; createdAt: number; updatedAt: number }>;
          updated_at?: string;
        };
      };
      novels: {
        Row: {
          id: string;
          hobbit_id: string;
          design_id: string | null;
          label: '学んだ' | '挑戦' | 'リトライ' | '分析' | '達成' | '感謝';
          note: string | null;
          content: string | null;
          is_published: boolean;
          published_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          hobbit_id: string;
          design_id?: string | null;
          label: '学んだ' | '挑戦' | 'リトライ' | '分析' | '達成' | '感謝';
          note?: string | null;
          content?: string | null;
          is_published?: boolean;
          published_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          label?: '学んだ' | '挑戦' | 'リトライ' | '分析' | '達成' | '感謝';
          note?: string | null;
          content?: string | null;
          is_published?: boolean;
          published_at?: string | null;
          updated_at?: string;
        };
      };
    };
  };
};
```

## Correctness Properties

_A property is a characteristic or behavior that should hold true across all valid executions of a system._

### Property 1: Authentication State Consistency

_For any_ user session, the auth state in React context SHALL match the Supabase session state.

**Validates: Requirements 3.4**

### Property 2: Data Ownership Isolation

_For any_ authenticated user, database queries SHALL only return data owned by that user (enforced by RLS).

**Validates: Requirements 2.7, 2.8**

### Property 3: Optimistic Update Rollback

_For any_ failed mutation, the local state SHALL be rolled back to the previous state.

**Validates: Requirements 6.4**

### Property 4: Foreign Key Integrity

_For any_ hobbit, its project_id SHALL reference an existing project owned by the same user.

**Validates: Requirements 2.6**

## Error Handling

### Authentication Errors

| Error                | User Message                                     | Action                           |
| -------------------- | ------------------------------------------------ | -------------------------------- |
| Invalid credentials  | メールアドレスまたはパスワードが正しくありません | Show toast, clear password field |
| Email already exists | このメールアドレスは既に登録されています         | Show toast                       |
| Session expired      | セッションが切れました。再度ログインしてください | Redirect to /auth                |

### Database Errors

| Error         | User Message                     | Action                                 |
| ------------- | -------------------------------- | -------------------------------------- |
| Network error | ネットワークエラーが発生しました | Show toast, retry button               |
| Insert failed | 作成に失敗しました               | Show toast, rollback optimistic update |
| Update failed | 更新に失敗しました               | Show toast, rollback optimistic update |
| Delete failed | 削除に失敗しました               | Show toast, rollback optimistic update |

## Testing Strategy

### Unit Tests

- Auth context: signUp, signIn, signOut methods
- Data hooks: CRUD operations with mocked Supabase client
- Error handling: rollback behavior

### Integration Tests

- Full auth flow: signup → login → logout
- Data persistence: create → read → update → delete
- RLS enforcement: user A cannot access user B's data

### Property-Based Tests

- Property 1: Auth state consistency (100 iterations)
- Property 2: Data ownership isolation (100 iterations)
- Property 3: Optimistic update rollback (100 iterations)
